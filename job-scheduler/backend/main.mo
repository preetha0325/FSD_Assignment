import Time "mo:core/Time";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Int "mo:core/Int";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";

import OutCall "http-outcalls/outcall";

actor {
  public type JobPriority = {
    #low;
    #medium;
    #high;
  };

  public type JobStatus = {
    #pending;
    #running;
    #deleted;
    #completed;
  };

  public type Job = {
    id : Nat;
    taskName : Text;
    payload : Text;
    priority : JobPriority;
    status : JobStatus;
    createdAt : Int;
    updatedAt : Int;
    completedAt : ?Int;
  };

  public type JobError = {
    #notFound;
    #alreadyRunning;
    #invalidInput;
  };

  public type RunJobResult = {
    #success;
    #jobNotFound;
    #jobAlreadyRunning;
    #webhookError : Text;
  };

  var nextId = 0;
  let jobs = Map.empty<Nat, Job>();

  let defaultWebhookUrl = "https://default-webhook.example.com";
  var webhookUrl : Text = defaultWebhookUrl;

  // HTTP Outcall Response Handlers
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  public shared ({ caller }) func createJob(
    taskName : Text,
    payload : Text,
    priority : JobPriority,
  ) : async Job {
    let id = nextId;
    nextId += 1;

    let now = Time.now();
    let job : Job = {
      id;
      taskName;
      payload;
      priority;
      status = #pending;
      createdAt = now;
      updatedAt = now;
      completedAt = null;
    };

    jobs.add(id, job);
    job;
  };

  public query ({ caller }) func getJobs() : async [Job] {
    jobs.values().toArray();
  };

  public query ({ caller }) func getJob(jobId : Nat) : async Job {
    switch (jobs.get(jobId)) {
      case (null) { Runtime.trap("Job does not exist") };
      case (?job) { job };
    };
  };

  public shared ({ caller }) func runJob(jobId : Nat) : async Job {
    let runningJob = jobs.get(jobId);

    switch (runningJob) {
      case (null) { Runtime.trap("Job does not exist") };
      case (?job) {
        if (job.status == #running) {
          Runtime.trap("Job is already running");
        };

        let updatedJob = {
          id = job.id;
          taskName = job.taskName;
          payload = job.payload;
          priority = job.priority;
          status = #running;
          createdAt = job.createdAt;
          updatedAt = Time.now();
          completedAt = job.completedAt;
        };

        jobs.add(jobId, updatedJob);
        updatedJob;
      };
    };
  };

  public shared ({ caller }) func completeJob(jobId : Nat) : async Job {
    let runningJob = jobs.get(jobId);

    switch (runningJob) {
      case (null) { Runtime.trap("Job does not exist") };
      case (?job) {
        let updatedJob = {
          id = job.id;
          taskName = job.taskName;
          payload = job.payload;
          priority = job.priority;
          status = #completed;
          createdAt = job.createdAt;
          updatedAt = Time.now();
          completedAt = ?Time.now();
        };

        jobs.add(jobId, updatedJob);
        await sendWebhook(updatedJob);
        updatedJob;
      };
    };
  };

  func sendWebhook(job : Job) : async () {
    let payload = job.payload.concat("\nCompleted at: " # debug_show (job.completedAt));
    ignore await OutCall.httpPostRequest(webhookUrl, [], payload, transform);
  };

  public shared ({ caller }) func updateWebhookUrl(url : Text) : async () {
    if (url.size() == 0) {
      Runtime.trap("URL cannot be empty");
    };
    webhookUrl := url;
  };
};
