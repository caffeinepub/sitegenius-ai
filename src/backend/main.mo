import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

actor {
  include MixinStorage();

  // Types
  type Project = {
    id : Text;
    user : Principal;
    title : Text;
    prompt : Text;
    generatedHTML : Text;
    sections : [Text];
    shareableSlug : Text;
    createdAt : Time.Time;
  };

  type ProjectInput = {
    title : Text;
    prompt : Text;
    generatedHTML : Text;
    sections : [Text];
    shareableSlug : Text;
  };

  type Template = {
    id : Text;
    name : Text;
    category : Text;
    description : Text;
    htmlContent : Text;
  };

  type UserProfile = {
    name : Text;
  };

  // Comparison module for Project
  module Project {
    public func compare(p1 : Project, p2 : Project) : Order.Order {
      Text.compare(p1.id, p2.id);
    };
  };

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // State
  let projects = Map.empty<Text, Project>();
  let templates = Map.empty<Text, Template>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  public shared ({ caller }) func initialize(adminToken : Text, userProvidedToken : Text) : async () {
    AccessControl.initialize(accessControlState, caller, adminToken, userProvidedToken);

    let initialTemplates = [
      {
        id = "template1";
        name = "Portfolio Website";
        category = "Personal";
        description = "A professional portfolio template";
        htmlContent = "<html><body>Portfolio</body></html>";
      },
      {
        id = "template2";
        name = "Business Landing";
        category = "Business";
        description = "A clean business landing page";
        htmlContent = "<html><body>Business</body></html>";
      },
      {
        id = "template3";
        name = "Blog";
        category = "Content";
        description = "Simple blog template";
        htmlContent = "<html><body>Blog</body></html>";
      },
      {
        id = "template4";
        name = "E-commerce";
        category = "Store";
        description = "Basic e-commerce website";
        htmlContent = "<html><body>Store</body></html>";
      },
    ];

    for (template in initialTemplates.values()) {
      templates.add(template.id, template);
    };
  };

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Project Management
  public shared ({ caller }) func createProject(input : ProjectInput) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create projects");
    };
    let id = input.title.concat(Time.now().toText());
    let newProject : Project = {
      id;
      user = caller;
      title = input.title;
      prompt = input.prompt;
      generatedHTML = input.generatedHTML;
      sections = input.sections;
      shareableSlug = input.shareableSlug;
      createdAt = Time.now();
    };
    projects.add(id, newProject);
    id;
  };

  public shared ({ caller }) func updateProject(id : Text, input : ProjectInput) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update projects");
    };
    switch (projects.get(id)) {
      case (?project) {
        if (project.user != caller) {
          Runtime.trap("Not authorized to update this project");
        };
        let updatedProject : Project = {
          id;
          user = caller;
          title = input.title;
          prompt = input.prompt;
          generatedHTML = input.generatedHTML;
          sections = input.sections;
          shareableSlug = input.shareableSlug;
          createdAt = project.createdAt;
        };
        projects.add(id, updatedProject);
      };
      case (null) { Runtime.trap("Project not found") };
    };
  };

  public shared ({ caller }) func deleteProject(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete projects");
    };
    switch (projects.get(id)) {
      case (?project) {
        if (project.user != caller) {
          Runtime.trap("Not authorized to delete this project");
        };
        projects.remove(id);
      };
      case (null) { Runtime.trap("Project not found") };
    };
  };

  public query ({ caller }) func getProject(id : Text) : async Project {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view projects");
    };
    switch (projects.get(id)) {
      case (null) { Runtime.trap("Project not found") };
      case (?project) {
        if (project.user != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Not authorized to view this project");
        };
        project;
      };
    };
  };

  public query ({ caller }) func getMyProjects() : async [Project] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get their projects");
    };
    projects.values().toArray().filter(func(p) { p.user == caller });
  };

  public query ({ caller }) func getProjectBySlug(slug : Text) : async Project {
    let project = projects.values().toArray().find(func(p) { p.shareableSlug == slug });
    switch (project) {
      case (?p) { p };
      case (null) { Runtime.trap("Project not found") };
    };
  };

  public query ({ caller }) func getAllProjects() : async [Project] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view projects");
    };
    projects.values().toArray().filter(func(p) { p.user == caller }).sort();
  };

  // Templates
  public query ({ caller }) func getAllTemplates() : async [Template] {
    templates.values().toArray();
  };

  public query ({ caller }) func getTemplatesByCategory(category : Text) : async [Template] {
    templates.values().toArray().filter(func(t) { t.category == category });
  };

  public query ({ caller }) func searchTemplates(searchText : Text) : async [Template] {
    let searchTextLower = searchText.toLower();
    templates.values().toArray().filter(
      func(t) {
        t.name.toLower().contains(#text searchTextLower) or t.description.toLower().contains(#text searchTextLower)
      }
    );
  };
};
