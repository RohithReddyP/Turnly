# Turnly – Document Workflow (Review → Approve)

## About the Project
This is a simple web app that shows how a teacher’s document goes through a review process before approval.

Instead of using WhatsApp or email, this system keeps everything in one place and tracks the document status clearly.

----

## What I Built


- A teacher can create multiple documents  
- Each document has a title and content  
- Documents can be sent for review  
- A reviewer can approve or reject  
- Rejection must include a comment  
- Rejected documents can be edited and resubmitted  
- Approved documents, if edited, go back for review[force rereview]  

---

## Workflow
Each document follows this flow:

Draft --> Pending Review --> Approved / Rejected --> Resubmit

-----

## Features
- Multi-document support  
- Status tracking (Draft, Pending, Approved, Rejected)  
- Rejection with comment  
- Resubmission flow  
- Edit after approval triggers re-review  
- Delete document with confirmation  
- Data stored using local storage  

----

## Edge Cases I Handled
- Cannot send empty document  
- Cannot reject without comment  
- Cannot approve if not in review  
- Editing after approval sends it back to review  
- Safe deletion of documents  

-------

## What I Learned
At first, I made a single document system, but it didn’t feel real.  
So I changed it to support multiple documents, which made it more practical.

I also learned how to manage different states and handle user actions properly.

-------------

## What I Would Improve
If I had more time, I would add:
- Version history  
- Assigning different reviewers  
- Timestamps  
- Better UI design  