let documents = [];
let currentDocId = null;

function loadData() {
  const saved = localStorage.getItem("documents");
  if (saved) {
    documents = JSON.parse(saved);
  }
  renderList();
  renderUI();
}

function saveData() {
  localStorage.setItem("documents", JSON.stringify(documents));
}

function createNewDocument() {
  const input = document.getElementById("newDocTitle");
  const title = input.value.trim();

  if (!title) {
    alert("Enter document title!");
    return;
  }

  const newDoc = {
    id: Date.now(),
    title,
    content: "",
    status: "draft",
    reviewComment: ""
  };

  documents.push(newDoc);
  currentDocId = newDoc.id;

  input.value = "";

  saveData();
  renderList();
  renderUI();
}

function getCurrentDoc() {
  return documents.find(doc => doc.id === currentDocId);
}

function renderList() {
  const list = document.getElementById("docList");
  list.innerHTML = "";

  documents.forEach(doc => {
    const item = document.createElement("div");

    item.style.display = "flex";
    item.style.justifyContent = "space-between";
    item.style.alignItems = "center";
    item.style.border = "1px solid #ccc";
    item.style.padding = "6px";
    item.style.marginBottom = "6px";

    const title = document.createElement("span");
    title.innerText = `${doc.title} (${doc.status})`;
    title.style.cursor = "pointer";

    title.onclick = () => {
      currentDocId = doc.id;
      renderUI();
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.onclick = (e) => {
      e.stopPropagation();
      deleteDocument(doc.id);
    };

    item.appendChild(title);
    item.appendChild(deleteBtn);

    if (doc.id === currentDocId) {
      item.style.backgroundColor = "#eef";
    }

    list.appendChild(item);
  });
}

function renderUI() {
  const doc = getCurrentDoc();

  if (!doc) {
    document.getElementById("docTitle").innerText = "No Document Selected";
    document.getElementById("docContent").value = "";
    document.getElementById("status").innerText = "Draft";
    document.getElementById("reviewDocContent").innerText = "No document selected";
    return;
  }

  document.getElementById("docTitle").innerText = doc.title;
  document.getElementById("docContent").value = doc.content;

  const statusEl = document.getElementById("status");

  if (doc.status === "pending") statusEl.innerText = "Pending Review";
  else if (doc.status === "approved") statusEl.innerText = "Approved";
  else if (doc.status === "rejected") statusEl.innerText = "Rejected";
  else statusEl.innerText = "Draft";

  if (doc.status === "rejected") {
    document.getElementById("reviewCommentBox").style.display = "block";
    document.getElementById("reviewComment").innerText = doc.reviewComment;
  } else {
    document.getElementById("reviewCommentBox").style.display = "none";
  }

  if (doc.status === "pending") {
    document.getElementById("reviewDocContent").innerText = doc.content;
  } else {
    document.getElementById("reviewDocContent").innerText = "No document available for review";
  }
}

function sendForReview() {
  const doc = getCurrentDoc();
  const content = document.getElementById("docContent").value.trim();

  if (!doc) return;

  if (!content) {
    alert("Write something first!");
    return;
  }

  if (doc.status === "approved" && content !== doc.content) {
    alert("Edited approved document → re-review required");
  }

  doc.content = content;
  doc.status = "pending";
  doc.reviewComment = "";

  saveData();
  renderList();
  renderUI();
}

function approveDocument() {
  const doc = getCurrentDoc();

  if (!doc || doc.status !== "pending") {
    alert("No pending document!");
    return;
  }

  doc.status = "approved";

  saveData();
  renderList();
  renderUI();
}

function rejectDocument() {
  const doc = getCurrentDoc();
  const commentInput = document.getElementById("rejectComment");
  const comment = commentInput.value.trim();

  if (!doc || doc.status !== "pending") {
    alert("No document to reject!");
    return;
  }

  if (!comment) {
    commentInput.style.border = "2px solid red";
    alert("Comment required!");
    return;
  }

  commentInput.style.border = "1px solid #ccc";

  doc.status = "rejected";
  doc.reviewComment = comment;

  commentInput.value = "";

  saveData();
  renderList();
  renderUI();
}

function resubmitDocument() {
  const doc = getCurrentDoc();
  const content = document.getElementById("docContent").value.trim();

  if (!doc || doc.status !== "rejected") {
    alert("Only rejected docs can be resubmitted!");
    return;
  }

  if (!content) {
    alert("Content cannot be empty!");
    return;
  }

  doc.content = content;
  doc.status = "pending";
  doc.reviewComment = "";

  saveData();
  renderList();
  renderUI();
}

function deleteDocument(id) {
  const doc = documents.find(d => d.id === id);
  if (!doc) return;

  const confirmDelete = confirm(`Delete "${doc.title}"? This cannot be undone.`);
  if (!confirmDelete) return;

  documents = documents.filter(d => d.id !== id);

  if (currentDocId === id) {
    currentDocId = documents.length ? documents[0].id : null;
  }

  saveData();
  renderList();
  renderUI();
}

loadData();