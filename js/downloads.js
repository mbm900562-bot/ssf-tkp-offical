/* ==========================================================================
   SSF TKP OFFICIAL — PRIVATE DOWNLOADS MODULE (MOCK / SANDBOX STAGE)
   Independent JS module. No live Firebase mutations or network uploads.
   ========================================================================== */
(function (global) {
  "use strict";

  const TEXT = {
    en: {
      sandboxTag: "SANDBOX / MOCK MODE — NO LIVE FIREBASE DATA OR DEPLOYMENT",
      heroKicker: "PRIVATE UNIT REPOSITORY",
      heroTitle: "Official Downloads",
      heroSub: "Protected circulars, program PDFs, reports, and unit meeting materials.",
      uploadPdf: "Upload PDF",
      foldersBtn: "Manage Folders",
      catsBtn: "Manage Categories",
      permsBtn: "User Permissions",
      auditBtn: "Audit History",
      kpiTotal: "Total Files",
      kpiPublished: "Published",
      kpiDrafts: "Unpublished Drafts",
      kpiFolders: "Folders / Categories",
      foldersTitle: "Folders",
      allFolders: "All Folders",
      allCats: "All Categories",
      searchPh: "Search title, description, or uploader...",
      sortNewest: "Newest First",
      sortOldest: "Oldest First",
      sortTitle: "Title (A–Z)",
      preview: "Preview PDF",
      download: "Download PDF",
      edit: "Edit Info",
      replace: "Replace PDF",
      publish: "Publish",
      unpublish: "Unpublish",
      del: "Delete",
      publishedBadge: "Published",
      draftBadge: "Unpublished",
      lockedTitle: "Restricted Private Area",
      lockedPublic: "Public visitors cannot view or download private SSF TKP unit documents. Please sign in as an authorized office bearer.",
      lockedMember: "Your account does not currently have permission to access the Downloads module. Contact the Main Admin to request access.",
      secTestTitle: "Security Guard Simulation — Direct URL & Revocation Check",
      secTestBtn: "Simulate Direct File URL Access",
      revokeBearerBtn: "Revoke Bearer Access Immediately",
      grantBearerBtn: "Grant Bearer Access",
      noResults: "No matching PDF documents found in this view.",
      emptyCat: "Uncategorized",
      emptyFolder: "General",
      close: "Close",
      cancel: "Cancel",
      save: "Save Changes",
      confirmDel: "Are you sure you want to delete this document? This cannot be undone.",
      uploadedBy: "Uploaded by",
      replacedNote: "PDF replaced in sandbox memory",
      accessMode: "Access Mode",
      viewDownloadMode: "View & Download",
      unauthGuest: "Unauthenticated Guest",
      zeroUrls: "Zero Private File URLs Exposed",
      docTitleLbl: "Document Title *",
      catLbl: "Category",
      folderLbl: "Folder",
      dateLbl: "Document Date",
      publishCheckLbl: "Publish to Authorized Bearers",
      descLbl: "Description",
      pickPdfLbl: "Select PDF from Device (Sandbox Simulated — Optional)",
      replacePdfLbl: "Replacement PDF File *",
      inlinePreviewNote: "Inline PDF Preview (where supported by browser)",
      newCatPh: "New category name...",
      newFolderPh: "New folder name...",
      addBtn: "Add",
      createBtn: "Create",
      renameBtn: "Rename",
      permModalDesc: "Main Admin explicitly controls per-user access. Revoking permission immediately disables downloads access.",
      viewDlPerm: "View & Download",
      adminManagePerm: "Admin Manage",
      roleMainAdmin: "Main Admin",
      roleBearer: "Committee Office Bearer",
      roleMember: "Unit Member (No Downloads Access)"
    },
    ml: {
      sandboxTag: "സാൻഡ്‌ബോക്സ് / മോക്ക് മോഡ് — ലൈവ് ഫയർബേസ് മാറ്റങ്ങളില്ല",
      heroKicker: "സ്വകാര്യ യൂണിറ്റ് രേഖകൾ",
      heroTitle: "ഔദ്യോഗിക ഡൗൺലോഡ്സ്",
      heroSub: "സർക്കുലറുകൾ, പ്രോഗ്രാം PDF-കൾ, റിപ്പോർട്ടുകൾ, മീറ്റിങ് രേഖകൾ എന്നിവ.",
      uploadPdf: "PDF അപ്‌ലോഡ്",
      foldersBtn: "ഫോൾഡറുകൾ",
      catsBtn: "വിഭാഗങ്ങൾ",
      permsBtn: "ഉപയോക്തൃ അനുമതികൾ",
      auditBtn: "ഓഡിറ്റ് ചരിത്രം",
      kpiTotal: "ആകെ ഫയലുകൾ",
      kpiPublished: "പ്രസിദ്ധീകരിച്ചവ",
      kpiDrafts: "പ്രസിദ്ധീകരിക്കാത്തവ",
      kpiFolders: "ഫോൾഡറുകൾ / വിഭാഗങ്ങൾ",
      foldersTitle: "ഫോൾഡറുകൾ",
      allFolders: "എല്ലാ ഫോൾഡറുകളും",
      allCats: "എല്ലാ വിഭാഗങ്ങളും",
      searchPh: "തലക്കെട്ട്, വിവരണം അല്ലെങ്കിൽ അപ്‌ലോഡ് ചെയ്തയാൾ തിരയുക...",
      sortNewest: "പുതിയത് ആദ്യം",
      sortOldest: "പഴയത് ആദ്യം",
      sortTitle: "പേര് ക്രമത്തിൽ",
      preview: "PDF കാണുക",
      download: "ഡൗൺലോഡ്",
      edit: "തിരുത്തുക",
      replace: "PDF മാറ്റുക",
      publish: "പ്രസിദ്ധീകരിക്കുക",
      unpublish: "പിൻവലിക്കുക",
      del: "ഇല്ലാതാക്കുക",
      publishedBadge: "പബ്ലിഷ് ചെയ്തു",
      draftBadge: "പ്രസിദ്ധീകരിച്ചിട്ടില്ല",
      lockedTitle: "പ്രവേശനം നിയന്ത്രിച്ചിരിക്കുന്നു",
      lockedPublic: "പൊതു സന്ദർശകർക്ക് സ്വകാര്യ യൂണിറ്റ് രേഖകൾ കാണാനോ ഡൗൺലോഡ് ചെയ്യാനോ കഴിയില്ല. ഭാരവാഹി ലോഗിൻ ഉപയോഗിക്കുക.",
      lockedMember: "നിങ്ങളുടെ അക്കൗണ്ടിന് ഡൗൺലോഡ്സ് വിഭാഗത്തിലേക്ക് അനുമതിയില്ല. അനുമതിക്കായി Main Admin-നെ ബന്ധപ്പെടുക.",
      secTestTitle: "സുരക്ഷാ പരിശോധന — ഡയറക്ട് URL & അനുമതി പിൻവലിക്കൽ",
      secTestBtn: "ഡയറക്ട് ഫയൽ URL പരിശോധിക്കുക",
      revokeBearerBtn: "ഭാരവാഹിയുടെ അനുമതി ഉടൻ റദ്ദാക്കുക",
      grantBearerBtn: "ഭാരവാഹിക്ക് അനുമതി നൽകുക",
      noResults: "ഈ വിഭാഗത്തിൽ ഫയലുകളൊന്നും കണ്ടെത്തിയില്ല.",
      emptyCat: "മറ്റുള്ളവ",
      emptyFolder: "പൊതുവായത്",
      close: "അടയ്ക്കുക",
      cancel: "റദ്ദാക്കുക",
      save: "സേവ് ചെയ്യുക",
      confirmDel: "ഈ ഫയൽ ഇല്ലാതാക്കണമെന്ന് ഉറപ്പാണോ?",
      uploadedBy: "അപ്‌ലോഡ് ചെയ്തത്",
      replacedNote: "പുതിയ PDF സാൻഡ്‌ബോക്സിൽ മാറ്റി",
      accessMode: "പ്രവേശന അനുമതി",
      viewDownloadMode: "കാണാനും ഡൗൺലോഡ് ചെയ്യാനും",
      unauthGuest: "ലോഗിൻ ചെയ്യാത്ത സന്ദർശകൻ",
      zeroUrls: "സ്വകാര്യ ഫയൽ URL-കൾ ഒന്നും തുറന്നിട്ടില്ല",
      docTitleLbl: "രേഖയുടെ തലക്കെട്ട് *",
      catLbl: "വിഭാഗം",
      folderLbl: "ഫോൾഡർ",
      dateLbl: "തീയതി",
      publishCheckLbl: "അനുമതിയുള്ള ഭാരവാഹികൾക്കായി പ്രസിദ്ധീകരിക്കുക",
      descLbl: "വിവരണം",
      pickPdfLbl: "ഫോണിൽ/കമ്പ്യൂട്ടറിൽ നിന്ന് PDF തിരഞ്ഞെടുക്കുക (സാൻഡ്‌ബോക്സ്)",
      replacePdfLbl: "പകരം വെക്കേണ്ട PDF ഫയൽ *",
      inlinePreviewNote: "PDF പ്രിവ്യൂ (ബ്രൗസർ പിന്തുണയ്ക്കുന്നിടത്ത്)",
      newCatPh: "പുതിയ വിഭാഗത്തിന്റെ പേര്...",
      newFolderPh: "പുതിയ ഫോൾഡറിന്റെ പേര്...",
      addBtn: "ചേർക്കുക",
      createBtn: "നിർമ്മിക്കുക",
      renameBtn: "പേര് മാറ്റുക",
      permModalDesc: "ഓരോ ഉപയോക്താവിനും Main Admin-ന് പ്രത്യേകം അനുമതി നൽകാം. അനുമതി നീക്കിയാൽ ഉടൻ പ്രവേശനം നഷ്ടപ്പെടും.",
      viewDlPerm: "കാണുക & ഡൗൺലോഡ്",
      adminManagePerm: "അഡ്മിൻ നിയന്ത്രണം",
      roleMainAdmin: "Main Admin",
      roleBearer: "കമ്മിറ്റി ഭാരവാഹി",
      roleMember: "യൂണിറ്റ് അംഗം (അനുമതിയില്ല)"
    }
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c];
    });
  }

  function buildMockPdfBlob(title, subtitle, bodyLines) {
    function pdfEsc(str) {
      return String(str || "").replace(/[^\x20-\x7E]/g, " ").replace(/([()\\])/g, "\\$1");
    }
    var lines = [
      "BT",
      "/F1 16 Tf",
      "50 760 Td",
      "(" + pdfEsc("SSF TKP OFFICIAL - PRIVATE DOCUMENT (MOCK)") + ") Tj",
      "/F1 13 Tf",
      "0 -28 Td",
      "(" + pdfEsc(title) + ") Tj",
      "/F1 10 Tf",
      "0 -20 Td",
      "(" + pdfEsc(subtitle) + ") Tj",
      "0 -24 Td"
    ];
    (bodyLines || []).forEach(function (line) {
      lines.push("(" + pdfEsc(line) + ") Tj");
      lines.push("0 -16 Td");
    });
    lines.push("ET");
    var stream = lines.join("\n");

    var objs = [
      "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n",
      "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n",
      "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj\n",
      "4 0 obj << /Length " + stream.length + " >> stream\n" + stream + "\nendstream\nendobj\n",
      "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n"
    ];
    var header = "%PDF-1.4\n";
    var offsets = [0];
    var pos = header.length;
    var body = "";
    objs.forEach(function (o) {
      offsets.push(pos);
      body += o;
      pos += o.length;
    });
    var xrefPos = header.length + body.length;
    var xref = "xref\n0 " + (objs.length + 1) + "\n0000000000 65535 f \n";
    for (var i = 1; i < offsets.length; i++) {
      xref += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
    }
    var trailer = "trailer << /Size " + (objs.length + 1) + " /Root 1 0 R >>\nstartxref\n" + xrefPos + "\n%%EOF";
    return new Blob([header + body + xref + trailer], { type: "application/pdf" });
  }

  function createInitialState() {
    return {
      lang: "en",
      sandboxMode: true,
      activeRoleKey: "main_admin",
      containerId: "downloadsRoot",
      onToast: null,
      users: {
        main_admin: {
          id: "bm0742349@gmail.com",
          name: "Muhammed Fawaz (Main Admin)",
          roleLabel: "Main Admin",
          isMainAdmin: true,
          perms: { downloads: true, downloads_manage: true }
        },
        authorized_bearer: {
          id: "nasl.p@ssftkp.org",
          name: "Hafiz Nasl P (General Secretary)",
          roleLabel: "Committee Office Bearer",
          isMainAdmin: false,
          perms: { downloads: true, downloads_manage: false }
        },
        unauthorized_member: {
          id: "member.demo@ssftkp.org",
          name: "Shameer T (Committee Member)",
          roleLabel: "Unit Member (No Downloads Access)",
          isMainAdmin: false,
          perms: { downloads: false, downloads_manage: false }
        },
        public_visitor: null
      },
      folders: [
        { id: "f_circ", name: "Official Circulars" },
        { id: "f_prog", name: "Program Guidelines" },
        { id: "f_meet", name: "Meeting Minutes & Materials" },
        { id: "f_rep", name: "Annual & Audit Reports" }
      ],
      categories: [
        "Official Notices",
        "Circulars",
        "Program PDFs",
        "Meeting Materials",
        "Reports"
      ],
      docs: [
        {
          id: "DL-101",
          title: "Unit Executive Committee Annual Circular 2026–27",
          description: "Official unit directive covering organizational calendar, monthly review guidelines, and membership targets.",
          category: "Circulars",
          folderId: "f_circ",
          date: "2026-11-28",
          fileName: "SSF-TKP-Circular-2026.pdf",
          sizeKb: 248,
          published: true,
          uploadedBy: "Main Admin",
          uploadedAt: "2026-11-28 10:15",
          storagePath: "downloads/f_circ/DL-101.pdf",
          blobUrl: null
        },
        {
          id: "DL-102",
          title: "Sahithyolsav 2026 Unit Stage Manual & Rules",
          description: "Complete program schedule, stage timings, judging rubrics, and team manager instructions for office bearers.",
          category: "Program PDFs",
          folderId: "f_prog",
          date: "2026-11-24",
          fileName: "Sahithyolsav-Manual-2026.pdf",
          sizeKb: 412,
          published: true,
          uploadedBy: "Main Admin",
          uploadedAt: "2026-11-24 18:40",
          storagePath: "downloads/f_prog/DL-102.pdf",
          blobUrl: null
        },
        {
          id: "DL-103",
          title: "Executive Meeting #14 Agenda & Financial Resolution Draft",
          description: "Internal meeting brief prepared for office bearers ahead of the monthly working committee sitting.",
          category: "Meeting Materials",
          folderId: "f_meet",
          date: "2026-11-20",
          fileName: "Meeting-14-Brief.pdf",
          sizeKb: 164,
          published: false,
          uploadedBy: "Main Admin",
          uploadedAt: "2026-11-20 21:05",
          storagePath: "downloads/f_meet/DL-103.pdf",
          blobUrl: null
        },
        {
          id: "DL-104",
          title: "Samastha Centenary Unit Delegation Notice",
          description: "Unit-level instructions, travel coordination sheet, and registration checkpoints for office bearers.",
          category: "Official Notices",
          folderId: "f_circ",
          date: "2026-11-16",
          fileName: "Centenary-Delegation-Notice.pdf",
          sizeKb: 195,
          published: true,
          uploadedBy: "Main Admin",
          uploadedAt: "2026-11-16 09:30",
          storagePath: "downloads/f_circ/DL-104.pdf",
          blobUrl: null
        }
      ],
      audit: [
        { ts: "2026-11-28 10:15", by: "Main Admin", action: "UPLOAD", target: "DL-101", details: "Uploaded SSF-TKP-Circular-2026.pdf (Published)" },
        { ts: "2026-11-24 18:40", by: "Main Admin", action: "UPLOAD", target: "DL-102", details: "Uploaded Sahithyolsav-Manual-2026.pdf (Published)" },
        { ts: "2026-11-20 21:05", by: "Main Admin", action: "UPLOAD_DRAFT", target: "DL-103", details: "Saved Meeting-14-Brief.pdf as Unpublished Draft" }
      ],
      selectedFolder: "all",
      selectedCategory: "all",
      searchQuery: "",
      sortBy: "newest",
      modal: null,
      securityTestLog: null,
      onRender: null,
      onLanguageChange: null
    };
  }

  var state = createInitialState();

  function t(key) {
    return (TEXT[state.lang] && TEXT[state.lang][key]) || TEXT.en[key] || key;
  }

  function currentUser() {
    return state.users[state.activeRoleKey] || null;
  }

  function isMainAdmin() {
    var u = currentUser();
    return !!(u && u.isMainAdmin);
  }

  function canManage() {
    var u = currentUser();
    return !!(u && (u.isMainAdmin || (u.perms && u.perms.downloads_manage === true)));
  }

  function canViewDownloads() {
    var u = currentUser();
    return !!(u && (u.isMainAdmin || (u.perms && (u.perms.downloads === true || u.perms.downloads_manage === true))));
  }

  function nowStr() {
    var d = new Date();
    return d.toISOString().slice(0, 16).replace("T", " ");
  }

  function addAudit(action, target, details) {
    var u = currentUser();
    state.audit.unshift({
      ts: nowStr(),
      by: u ? u.name : "Public Visitor (Unauthenticated)",
      action: action,
      target: target,
      details: details
    });
  }

  function notify(msg, isErr) {
    if (typeof state.onToast === "function") {
      state.onToast(msg, isErr);
      return;
    }
    var box = document.getElementById("dlToastHost");
    if (!box) return;
    var el = document.createElement("div");
    el.className = "dl-toast" + (isErr ? " err" : "");
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(function () { el.remove(); }, isErr ? 4200 : 2800);
  }

  function getDocBlobUrl(doc) {
    if (doc.blobUrl) return doc.blobUrl;
    var folderObj = state.folders.find(function (f) { return f.id === doc.folderId; });
    var blob = buildMockPdfBlob(
      doc.title,
      "Category: " + doc.category + " | Folder: " + (folderObj ? folderObj.name : "General") + " | Date: " + doc.date,
      [
        "Document ID: " + doc.id,
        "Storage Path (Protected): " + doc.storagePath,
        "Uploaded By: " + doc.uploadedBy + " (" + doc.uploadedAt + ")",
        "Status: " + (doc.published ? "Published (Authorized Viewers)" : "Unpublished Draft (Admin Only)"),
        "------------------------------------------------------------",
        doc.description,
        "------------------------------------------------------------",
        "Mock Sandbox Preview: Live PDFs will stream via authenticated token verification."
      ]
    );
    doc.blobUrl = URL.createObjectURL(blob);
    return doc.blobUrl;
  }

  function visibleDocsForCurrentUser() {
    if (!canViewDownloads()) return [];
    var manage = canManage();
    return state.docs.filter(function (d) {
      return manage || d.published === true;
    });
  }

  function filteredDocs() {
    var list = visibleDocsForCurrentUser().slice();
    if (state.selectedFolder !== "all") {
      list = list.filter(function (d) { return d.folderId === state.selectedFolder; });
    }
    if (state.selectedCategory !== "all") {
      list = list.filter(function (d) { return d.category === state.selectedCategory; });
    }
    var q = state.searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(function (d) {
        return (d.title || "").toLowerCase().includes(q) ||
               (d.description || "").toLowerCase().includes(q) ||
               (d.category || "").toLowerCase().includes(q) ||
               (d.uploadedBy || "").toLowerCase().includes(q) ||
               (d.fileName || "").toLowerCase().includes(q);
      });
    }
    if (state.sortBy === "newest") {
      list.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
    } else if (state.sortBy === "oldest") {
      list.sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); });
    } else {
      list.sort(function (a, b) { return String(a.title).localeCompare(String(b.title)); });
    }
    return list;
  }

  function authorizeDocumentAccess(docId) {
    var u = currentUser();
    if (!u) {
      return { ok: false, code: 401, reason: "Unauthenticated public visitor blocked by Security Rule." };
    }
    if (!canViewDownloads()) {
      return { ok: false, code: 403, reason: "User lacks explicit 'downloads' permission (or permission was revoked)." };
    }
    var doc = state.docs.find(function (d) { return d.id === docId; });
    if (!doc) {
      return { ok: false, code: 404, reason: "Document not found." };
    }
    if (!doc.published && !canManage()) {
      return { ok: false, code: 403, reason: "Unpublished draft document is restricted to authorized Admins only." };
    }
    return { ok: true, code: 200, doc: doc };
  }

  /* ---- Actions ---- */
  function setRole(roleKey) {
    state.activeRoleKey = roleKey;
    state.modal = null;
    state.securityTestLog = null;
    render();
  }

  function setLanguage(lang, silent) {
    state.lang = lang === "ml" ? "ml" : "en";
    if (!silent && typeof state.onLanguageChange === "function") {
      try { state.onLanguageChange(state.lang); } catch (e) {}
    }
    render();
  }

  function toggleBearerPermission(grant) {
    var bearer = state.users.authorized_bearer;
    bearer.perms.downloads = !!grant;
    addAudit(
      grant ? "PERM_GRANTED" : "PERM_REVOKED",
      bearer.id,
      (grant ? "Granted" : "Revoked") + " downloads access immediately"
    );
    notify(grant ? "Bearer Downloads permission granted." : "Bearer Downloads permission REVOKED immediately.", !grant);
    if (!canViewDownloads()) {
      state.modal = null;
    }
    render();
  }

  function testDirectUrl(docId) {
    var targetId = docId || (state.docs[0] && state.docs[0].id) || "DL-101";
    var check = authorizeDocumentAccess(targetId);
    var doc = state.docs.find(function (d) { return d.id === targetId; });
    var path = doc ? doc.storagePath : "downloads/f_circ/DL-101.pdf";
    if (!check.ok) {
      addAudit("BLOCKED_DIRECT_URL", targetId, "HTTP " + check.code + " on " + path + " — " + check.reason);
      state.securityTestLog = {
        allowed: false,
        code: check.code,
        path: "/api/downloads/file?id=" + targetId,
        msg: "BLOCKED (HTTP " + check.code + "): " + check.reason + " No file URL or PDF stream was exposed."
      };
    } else {
      addAudit("DIRECT_URL_VERIFIED", targetId, "HTTP 200 authorized short-lived stream for " + path);
      state.securityTestLog = {
        allowed: true,
        code: 200,
        path: "/api/downloads/file?id=" + targetId,
        msg: "VERIFIED (HTTP 200): Authenticated user holds active 'downloads' permission. Stream served with Cache-Control: no-store (no permanent public token URL)."
      };
    }
    render();
  }

  function openPreview(docId) {
    var check = authorizeDocumentAccess(docId);
    if (!check.ok) {
      addAudit("BLOCKED_PREVIEW", docId, check.reason);
      notify(check.reason, true);
      render();
      return;
    }
    addAudit("PREVIEW_PDF", docId, "Previewed " + check.doc.fileName);
    state.modal = { type: "preview", docId: docId };
    render();
  }

  function triggerDownload(docId) {
    var check = authorizeDocumentAccess(docId);
    if (!check.ok) {
      addAudit("BLOCKED_DOWNLOAD", docId, check.reason);
      notify(check.reason, true);
      render();
      return;
    }
    var url = getDocBlobUrl(check.doc);
    var a = document.createElement("a");
    a.href = url;
    a.download = check.doc.fileName || (check.doc.id + ".pdf");
    document.body.appendChild(a);
    a.click();
    a.remove();
    addAudit("DOWNLOAD_PDF", docId, "Downloaded " + check.doc.fileName);
    notify("Downloaded: " + check.doc.fileName);
    render();
  }

  function togglePublish(docId) {
    if (!canManage()) return notify("Unauthorized", true);
    var doc = state.docs.find(function (d) { return d.id === docId; });
    if (!doc) return;
    doc.published = !doc.published;
    addAudit(doc.published ? "PUBLISH" : "UNPUBLISH", docId, doc.title);
    notify(doc.published ? "Document published to authorized users." : "Document unpublished (hidden from non-admins).");
    render();
  }

  function deleteDoc(docId) {
    if (!canManage()) return notify("Unauthorized", true);
    var doc = state.docs.find(function (d) { return d.id === docId; });
    if (!doc) return;
    if (!global.confirm(t("confirmDel"))) return;
    if (doc.blobUrl) {
      try { URL.revokeObjectURL(doc.blobUrl); } catch (e) {}
    }
    state.docs = state.docs.filter(function (d) { return d.id !== docId; });
    addAudit("DELETE", docId, "Deleted " + doc.title + " (" + doc.fileName + ")");
    notify("Document deleted.");
    render();
  }

  function openUploadModal(docId) {
    if (!canManage()) return notify("Unauthorized", true);
    state.modal = { type: docId ? "edit" : "upload", docId: docId || null };
    render();
  }

  function openReplaceModal(docId) {
    if (!canManage()) return notify("Unauthorized", true);
    state.modal = { type: "replace", docId: docId };
    render();
  }

  function submitDocForm(formEl) {
    if (!canManage()) return notify("Unauthorized", true);
    var fd = new FormData(formEl);
    var title = String(fd.get("title") || "").trim();
    var description = String(fd.get("description") || "").trim();
    var category = String(fd.get("category") || "").trim();
    var folderId = String(fd.get("folderId") || "").trim();
    var date = String(fd.get("date") || "").trim() || new Date().toISOString().slice(0, 10);
    var published = fd.get("published") === "on";
    var fileInput = formEl.querySelector('input[type="file"]');
    var file = fileInput && fileInput.files && fileInput.files[0];

    if (!title) return notify("Title is required.", true);

    if (file) {
      if (file.type !== "application/pdf" && !/\.pdf$/i.test(file.name)) {
        return notify("Only PDF (.pdf) files are allowed.", true);
      }
      if (file.size > 15 * 1024 * 1024) {
        return notify("PDF exceeds 15 MB limit.", true);
      }
    }

    var mode = state.modal && state.modal.type;
    if (mode === "edit") {
      var existing = state.docs.find(function (d) { return d.id === state.modal.docId; });
      if (!existing) return;
      existing.title = title;
      existing.description = description;
      existing.category = category;
      existing.folderId = folderId;
      existing.date = date;
      existing.published = published;
      if (existing.blobUrl && !existing.customFile) {
        try { URL.revokeObjectURL(existing.blobUrl); } catch (e) {}
        existing.blobUrl = null;
      }
      addAudit("EDIT_META", existing.id, "Updated metadata for " + title);
      notify("Document updated.");
    } else {
      var newId = "DL-" + (100 + state.docs.length + Math.floor(Math.random() * 90));
      var fileName = file ? file.name : title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".pdf";
      var sizeKb = file ? Math.max(1, Math.round(file.size / 1024)) : 180;
      var blobUrl = file ? URL.createObjectURL(file) : null;
      var u = currentUser();
      state.docs.unshift({
        id: newId,
        title: title,
        description: description || "Official SSF TKP unit document.",
        category: category || state.categories[0] || "Circulars",
        folderId: folderId || (state.folders[0] && state.folders[0].id) || "f_circ",
        date: date,
        fileName: fileName,
        sizeKb: sizeKb,
        published: published,
        uploadedBy: u ? u.name : "Main Admin",
        uploadedAt: nowStr(),
        storagePath: "downloads/" + folderId + "/" + newId + ".pdf",
        blobUrl: blobUrl,
        customFile: !!file
      });
      addAudit("UPLOAD", newId, "Simulated upload of " + fileName + (published ? " (Published)" : " (Draft)"));
      notify("PDF added in Sandbox Mode.");
    }
    state.modal = null;
    render();
  }

  function submitReplaceForm(formEl) {
    if (!canManage()) return notify("Unauthorized", true);
    var doc = state.docs.find(function (d) { return d.id === (state.modal && state.modal.docId); });
    if (!doc) return;
    var fileInput = formEl.querySelector('input[type="file"]');
    var file = fileInput && fileInput.files && fileInput.files[0];
    if (!file) return notify("Please select a replacement PDF file.", true);
    if (file.type !== "application/pdf" && !/\.pdf$/i.test(file.name)) {
      return notify("Only PDF (.pdf) files are allowed.", true);
    }
    if (doc.blobUrl) {
      try { URL.revokeObjectURL(doc.blobUrl); } catch (e) {}
    }
    doc.blobUrl = URL.createObjectURL(file);
    doc.fileName = file.name;
    doc.sizeKb = Math.max(1, Math.round(file.size / 1024));
    doc.customFile = true;
    doc.uploadedAt = nowStr();
    addAudit("REPLACE_PDF", doc.id, "Replaced PDF file with " + file.name);
    notify(t("replacedNote") + ": " + file.name);
    state.modal = null;
    render();
  }

  function addCategory(name) {
    if (!canManage()) return;
    var clean = String(name || "").trim();
    if (!clean) return;
    if (state.categories.indexOf(clean) >= 0) return notify("Category already exists.", true);
    state.categories.push(clean);
    addAudit("CAT_ADD", clean, "Created category " + clean);
    render();
  }

  function renameCategory(oldName) {
    if (!canManage()) return;
    var next = global.prompt("Rename category:", oldName);
    if (!next || !next.trim() || next.trim() === oldName) return;
    var clean = next.trim();
    state.categories = state.categories.map(function (c) { return c === oldName ? clean : c; });
    state.docs.forEach(function (d) { if (d.category === oldName) d.category = clean; });
    if (state.selectedCategory === oldName) state.selectedCategory = clean;
    addAudit("CAT_EDIT", oldName, "Renamed to " + clean);
    render();
  }

  function deleteCategory(name) {
    if (!canManage()) return;
    if (!global.confirm("Delete category '" + name + "'? Existing files will move to 'Uncategorized'.")) return;
    state.categories = state.categories.filter(function (c) { return c !== name; });
    state.docs.forEach(function (d) { if (d.category === name) d.category = t("emptyCat"); });
    if (state.selectedCategory === name) state.selectedCategory = "all";
    addAudit("CAT_DEL", name, "Deleted category " + name);
    render();
  }

  function addFolder(name) {
    if (!canManage()) return;
    var clean = String(name || "").trim();
    if (!clean) return;
    var id = "f_" + Date.now().toString(36);
    state.folders.push({ id: id, name: clean });
    addAudit("FOLDER_ADD", id, "Created folder " + clean);
    render();
  }

  function renameFolder(id) {
    if (!canManage()) return;
    var f = state.folders.find(function (x) { return x.id === id; });
    if (!f) return;
    var next = global.prompt("Rename folder:", f.name);
    if (!next || !next.trim()) return;
    var prev = f.name;
    f.name = next.trim();
    addAudit("FOLDER_EDIT", id, "Renamed '" + prev + "' to '" + f.name + "'");
    render();
  }

  function deleteFolder(id) {
    if (!canManage()) return;
    if (state.folders.length <= 1) return notify("At least one folder must remain.", true);
    var f = state.folders.find(function (x) { return x.id === id; });
    if (!f || !global.confirm("Delete folder '" + f.name + "'? Files inside move to the first folder.")) return;
    state.folders = state.folders.filter(function (x) { return x.id !== id; });
    var fallback = state.folders[0].id;
    state.docs.forEach(function (d) { if (d.folderId === id) d.folderId = fallback; });
    if (state.selectedFolder === id) state.selectedFolder = "all";
    addAudit("FOLDER_DEL", id, "Deleted folder " + f.name);
    render();
  }

  function updateUserPerm(userKey, permKey, val) {
    if (!isMainAdmin()) return notify("Only Main Admin can modify permissions.", true);
    var u = state.users[userKey];
    if (!u || u.isMainAdmin) return;
    u.perms[permKey] = !!val;
    if (permKey === "downloads_manage" && val) u.perms.downloads = true;
    addAudit("PERM_UPDATE", u.id, permKey + " = " + (!!val));
    notify("Updated permission for " + u.name);
    render();
  }

  /* ---- Icons ---- */
  function svg(path, extraClass) {
    return '<svg class="dl-ico ' + (extraClass || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + path + "</svg>";
  }
  var IC = {
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    tag: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    audit: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>'
  };

  /* ---- Renderers ---- */
  function renderSandboxBar() {
    if (!state.sandboxMode) return "";
    var roles = [
      ["main_admin", "1. Main Admin"],
      ["authorized_bearer", "2. Authorized Office Bearer"],
      ["unauthorized_member", "3. Unauthorized Member"],
      ["public_visitor", "4. Public Visitor"]
    ];
    var bearerActive = !!(state.users.authorized_bearer.perms.downloads);
    return (
      '<div class="dl-sandbox-bar">' +
        '<div class="dl-sandbox-top">' +
          '<span class="dl-sandbox-badge">● ' + esc(t("sandboxTag")) + "</span>" +
          '<div style="display:flex;gap:6px">' +
            '<button class="dl-sb-btn" onclick="SSFDownloads.setLanguage(\'en\')">EN' + (state.lang === "en" ? " ✓" : "") + "</button>" +
            '<button class="dl-sb-btn" onclick="SSFDownloads.setLanguage(\'ml\')">ML' + (state.lang === "ml" ? " ✓" : "") + "</button>" +
          "</div>" +
        "</div>" +
        '<div class="dl-sandbox-roles">' +
          roles.map(function (r) {
            return '<button class="dl-role-btn ' + (state.activeRoleKey === r[0] ? "active" : "") + '" onclick="SSFDownloads.setRole(\'' + r[0] + '\')">' + esc(r[1]) + "</button>";
          }).join("") +
        "</div>" +
        '<div class="dl-sandbox-actions">' +
          '<button class="dl-sb-btn ' + (bearerActive ? "warn" : "") + '" onclick="SSFDownloads.toggleBearerPermission(' + (!bearerActive) + ')">' +
            esc(bearerActive ? t("revokeBearerBtn") : t("grantBearerBtn")) +
          "</button>" +
          '<button class="dl-sb-btn" onclick="SSFDownloads.testDirectUrl(\'DL-101\')">' + esc(t("secTestBtn")) + " (DL-101)</button>" +
          '<button class="dl-sb-btn" onclick="SSFDownloads.testDirectUrl(\'DL-103\')">Test Draft URL (DL-103)</button>' +
        "</div>" +
      "</div>"
    );
  }

  function renderSecurityLogBox() {
    if (!state.securityTestLog) return "";
    var s = state.securityTestLog;
    return (
      '<div class="dl-sec-box">' +
        '<div class="dl-sec-head"><b>' + svg(IC.shield) + " " + esc(t("secTestTitle")) + '</b><span class="dl-badge ' + (s.allowed ? "" : "amber") + '">HTTP ' + s.code + "</span></div>" +
        '<div class="dl-sec-result"><div><b>Target Endpoint:</b> <code>' + esc(s.path) + "</code></div><div style=\"margin-top:4px\">" + esc(s.msg) + "</div></div>" +
      "</div>"
    );
  }

  function renderLockedView() {
    var u = currentUser();
    var msg = u ? t("lockedMember") : t("lockedPublic");
    return (
      '<div class="dl-wrap">' +
        renderSandboxBar() +
        renderSecurityLogBox() +
        '<div class="dl-locked">' +
          '<div class="dl-locked-ico">' + svg(IC.lock) + "</div>" +
          "<h3>" + esc(t("lockedTitle")) + "</h3>" +
          "<p>" + esc(msg) + "</p>" +
          '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">' +
            '<span class="dl-badge neutral">' + esc(u ? u.name : t("unauthGuest")) + "</span>" +
            '<span class="dl-badge amber">' + esc(t("zeroUrls")) + "</span>" +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  function renderModal() {
    if (!state.modal) return "";
    var m = state.modal;

    if (m.type === "preview") {
      var check = authorizeDocumentAccess(m.docId);
      if (!check.ok) return "";
      var doc = check.doc;
      var url = getDocBlobUrl(doc);
      return (
        '<div class="dl-modal-backdrop" onclick="if(event.target===this)SSFDownloads.closeModal()">' +
          '<div class="dl-modal wide">' +
            '<div class="dl-modal-head">' +
              "<h3>" + esc(doc.title) + "</h3>" +
              '<button class="dl-btn sm" onclick="SSFDownloads.closeModal()">' + esc(t("close")) + "</button>" +
            "</div>" +
            '<div class="dl-modal-body">' +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
                '<span class="dl-badge">' + esc(doc.category) + "</span>" +
                '<span class="dl-badge blue">' + esc(doc.fileName) + " (" + doc.sizeKb + " KB)</span>" +
                '<span class="dl-badge neutral">' + esc(doc.date) + "</span>" +
              "</div>" +
              '<p style="margin:0;font-size:13.5px;color:var(--dl-ink-2)">' + esc(doc.description) + "</p>" +
              '<div class="dl-pdf-preview-box">' +
                '<div class="dl-pdf-preview-note"><span>📄 ' + esc(t("inlinePreviewNote")) + '</span><button class="dl-btn sm primary" onclick="SSFDownloads.triggerDownload(\'' + esc(doc.id) + '\')">' + svg(IC.download) + esc(t("download")) + "</button></div>" +
                '<iframe class="dl-pdf-frame" src="' + esc(url) + '" title="PDF Preview"></iframe>' +
              "</div>" +
            "</div>" +
            '<div class="dl-modal-foot">' +
              '<button class="dl-btn" onclick="SSFDownloads.closeModal()">' + esc(t("close")) + "</button>" +
              '<button class="dl-btn primary" onclick="SSFDownloads.triggerDownload(\'' + esc(doc.id) + '\')">' + svg(IC.download) + esc(t("download")) + "</button>" +
            "</div>" +
          "</div>" +
        "</div>"
      );
    }

    if ((m.type === "upload" || m.type === "edit") && canManage()) {
      var editDoc = m.docId ? state.docs.find(function (d) { return d.id === m.docId; }) : null;
      return (
        '<div class="dl-modal-backdrop" onclick="if(event.target===this)SSFDownloads.closeModal()">' +
          '<div class="dl-modal">' +
            '<div class="dl-modal-head">' +
              "<h3>" + esc(editDoc ? t("edit") : t("uploadPdf")) + "</h3>" +
              '<button class="dl-btn sm" onclick="SSFDownloads.closeModal()">✕</button>' +
            "</div>" +
            '<form id="dlDocForm" onsubmit="event.preventDefault();SSFDownloads.submitDocForm(this)">' +
              '<div class="dl-modal-body">' +
                '<div class="dl-form-grid">' +
                  '<div class="dl-field full"><label>' + esc(t("docTitleLbl")) + '</label><input class="dl-input" name="title" required value="' + esc(editDoc ? editDoc.title : "") + '" placeholder="e.g. Monthly Unit Circular"></div>' +
                  '<div class="dl-field"><label>' + esc(t("catLbl")) + '</label><select class="dl-select" name="category">' +
                    state.categories.map(function (c) {
                      return '<option value="' + esc(c) + '" ' + (editDoc && editDoc.category === c ? "selected" : "") + ">" + esc(c) + "</option>";
                    }).join("") +
                  "</select></div>" +
                  '<div class="dl-field"><label>' + esc(t("folderLbl")) + '</label><select class="dl-select" name="folderId">' +
                    state.folders.map(function (f) {
                      return '<option value="' + esc(f.id) + '" ' + (editDoc && editDoc.folderId === f.id ? "selected" : "") + ">" + esc(f.name) + "</option>";
                    }).join("") +
                  "</select></div>" +
                  '<div class="dl-field"><label>' + esc(t("dateLbl")) + '</label><input class="dl-input" type="date" name="date" value="' + esc(editDoc ? editDoc.date : new Date().toISOString().slice(0, 10)) + '"></div>' +
                  '<div class="dl-field" style="justify-content:flex-end"><label style="display:flex;align-items:center;gap:8px;cursor:pointer;padding:10px 0;flex-direction:row"><input type="checkbox" style="width:auto" name="published" ' + (!editDoc || editDoc.published ? "checked" : "") + '> ' + esc(t("publishCheckLbl")) + '</label></div>' +
                  '<div class="dl-field full"><label>' + esc(t("descLbl")) + '</label><textarea class="dl-textarea" name="description" rows="3" placeholder="...">' + esc(editDoc ? editDoc.description : "") + "</textarea></div>" +
                  (!editDoc ? '<div class="dl-field full"><label>' + esc(t("pickPdfLbl")) + '</label><input class="dl-input" type="file" name="pdfFile" accept="application/pdf,.pdf"></div>' : "") +
                "</div>" +
              "</div>" +
              '<div class="dl-modal-foot">' +
                '<button type="button" class="dl-btn" onclick="SSFDownloads.closeModal()">' + esc(t("cancel")) + "</button>" +
                '<button type="submit" class="dl-btn primary">' + esc(editDoc ? t("save") : t("uploadPdf")) + "</button>" +
              "</div>" +
            "</form>" +
          "</div>" +
        "</div>"
      );
    }

    if (m.type === "replace" && canManage()) {
      var rDoc = state.docs.find(function (d) { return d.id === m.docId; });
      if (!rDoc) return "";
      return (
        '<div class="dl-modal-backdrop" onclick="if(event.target===this)SSFDownloads.closeModal()">' +
          '<div class="dl-modal">' +
            '<div class="dl-modal-head"><h3>' + esc(t("replace")) + " — " + esc(rDoc.fileName) + '</h3><button class="dl-btn sm" onclick="SSFDownloads.closeModal()">✕</button></div>' +
            '<form onsubmit="event.preventDefault();SSFDownloads.submitReplaceForm(this)">' +
              '<div class="dl-modal-body">' +
                '<p style="margin:0;font-size:13.5px;color:var(--dl-mut)">Choose a replacement PDF file for <b>' + esc(rDoc.title) + "</b>. Title, folder, category, and audit history remain preserved.</p>" +
                '<div class="dl-field"><label>Replacement PDF File *</label><input class="dl-input" type="file" name="pdfFile" accept="application/pdf,.pdf" required></div>' +
              "</div>" +
              '<div class="dl-modal-foot">' +
                '<button type="button" class="dl-btn" onclick="SSFDownloads.closeModal()">' + esc(t("cancel")) + "</button>" +
                '<button type="submit" class="dl-btn primary">' + esc(t("replace")) + "</button>" +
              "</div>" +
            "</form>" +
          "</div>" +
        "</div>"
      );
    }

    if (m.type === "categories" && canManage()) {
      return (
        '<div class="dl-modal-backdrop" onclick="if(event.target===this)SSFDownloads.closeModal()">' +
          '<div class="dl-modal">' +
            '<div class="dl-modal-head"><h3>' + esc(t("catsBtn")) + '</h3><button class="dl-btn sm" onclick="SSFDownloads.closeModal()">✕</button></div>' +
            '<div class="dl-modal-body">' +
              '<form style="display:flex;gap:8px" onsubmit="event.preventDefault();SSFDownloads.addCategory(this.catName.value);this.reset()">' +
                '<input class="dl-input" name="catName" placeholder="New category name..." required>' +
                '<button class="dl-btn primary" type="submit">Add</button>' +
              "</form>" +
              state.categories.map(function (c) {
                return '<div class="dl-list-row"><b>' + esc(c) + '</b><div style="display:flex;gap:6px"><button class="dl-btn sm" onclick="SSFDownloads.renameCategory(\'' + esc(c) + '\')">Rename</button><button class="dl-btn sm danger" onclick="SSFDownloads.deleteCategory(\'' + esc(c) + '\')">Delete</button></div></div>';
              }).join("") +
            "</div>" +
          "</div>" +
        "</div>"
      );
    }

    if (m.type === "folders" && canManage()) {
      return (
        '<div class="dl-modal-backdrop" onclick="if(event.target===this)SSFDownloads.closeModal()">' +
          '<div class="dl-modal">' +
            '<div class="dl-modal-head"><h3>' + esc(t("foldersBtn")) + '</h3><button class="dl-btn sm" onclick="SSFDownloads.closeModal()">✕</button></div>' +
            '<div class="dl-modal-body">' +
              '<form style="display:flex;gap:8px" onsubmit="event.preventDefault();SSFDownloads.addFolder(this.folderName.value);this.reset()">' +
                '<input class="dl-input" name="folderName" placeholder="New folder name..." required>' +
                '<button class="dl-btn primary" type="submit">Create</button>' +
              "</form>" +
              state.folders.map(function (f) {
                return '<div class="dl-list-row"><b>' + svg(IC.folder) + " " + esc(f.name) + '</b><div style="display:flex;gap:6px"><button class="dl-btn sm" onclick="SSFDownloads.renameFolder(\'' + esc(f.id) + '\')">Rename</button><button class="dl-btn sm danger" onclick="SSFDownloads.deleteFolder(\'' + esc(f.id) + '\')">Delete</button></div></div>';
              }).join("") +
            "</div>" +
          "</div>" +
        "</div>"
      );
    }

    if (m.type === "perms" && isMainAdmin()) {
      var list = ["authorized_bearer", "unauthorized_member"];
      return (
        '<div class="dl-modal-backdrop" onclick="if(event.target===this)SSFDownloads.closeModal()">' +
          '<div class="dl-modal">' +
            '<div class="dl-modal-head"><h3>' + esc(t("permsBtn")) + '</h3><button class="dl-btn sm" onclick="SSFDownloads.closeModal()">✕</button></div>' +
            '<div class="dl-modal-body">' +
              '<p style="margin:0;font-size:13px;color:var(--dl-mut)">Main Admin explicitly controls per-user access. Revoking permission immediately disables downloads access.</p>' +
              list.map(function (k) {
                var u = state.users[k];
                return (
                  '<div class="dl-perm-row">' +
                    '<div><b>' + esc(u.name) + '</b><div style="font-size:12px;color:var(--dl-mut)">' + esc(u.id) + " · " + esc(u.roleLabel) + "</div></div>" +
                    '<div class="dl-perm-checks">' +
                      '<label><input type="checkbox" ' + (u.perms.downloads ? "checked" : "") + ' onchange="SSFDownloads.updateUserPerm(\'' + k + '\',\'downloads\',this.checked)"> View &amp; Download</label>' +
                      '<label><input type="checkbox" ' + (u.perms.downloads_manage ? "checked" : "") + ' onchange="SSFDownloads.updateUserPerm(\'' + k + '\',\'downloads_manage\',this.checked)"> Admin Manage</label>' +
                    "</div>" +
                  "</div>"
                );
              }).join("") +
            "</div>" +
          "</div>" +
        "</div>"
      );
    }

    if (m.type === "audit" && isMainAdmin()) {
      return (
        '<div class="dl-modal-backdrop" onclick="if(event.target===this)SSFDownloads.closeModal()">' +
          '<div class="dl-modal wide">' +
            '<div class="dl-modal-head"><h3>' + esc(t("auditBtn")) + '</h3><button class="dl-btn sm" onclick="SSFDownloads.closeModal()">✕</button></div>' +
            '<div class="dl-modal-body">' +
              state.audit.map(function (a) {
                return '<div class="dl-list-row"><div><span class="dl-badge blue">' + esc(a.action) + '</span> <b>' + esc(a.target) + '</b><div style="font-size:12.5px;margin-top:3px">' + esc(a.details) + '</div></div><div style="text-align:right;font-size:11.5px;color:var(--dl-mut)"><div>' + esc(a.by) + "</div><div>" + esc(a.ts) + "</div></div></div>";
              }).join("") +
            "</div>" +
          "</div>" +
        "</div>"
      );
    }

    return "";
  }

  function renderAuthorizedView() {
    var u = currentUser();
    var manage = canManage();
    var allVisible = visibleDocsForCurrentUser();
    var list = filteredDocs();
    var pubCount = allVisible.filter(function (d) { return d.published; }).length;
    var draftCount = allVisible.filter(function (d) { return !d.published; }).length;

    return (
      '<div class="dl-wrap">' +
        renderSandboxBar() +
        renderSecurityLogBox() +
        '<div class="dl-hero">' +
          "<div>" +
            '<div class="dl-hero-kicker">' + svg(IC.lock) + " " + esc(t("heroKicker")) + " · " + esc(u.roleLabel) + "</div>" +
            "<h2>" + esc(t("heroTitle")) + "</h2>" +
            "<p>" + esc(t("heroSub")) + "</p>" +
          "</div>" +
          '<div class="dl-hero-acts">' +
            (manage ? '<button class="dl-btn hero-primary" onclick="SSFDownloads.openUploadModal()">' + svg(IC.upload) + esc(t("uploadPdf")) + "</button>" : "") +
            (manage ? '<button class="dl-btn hero-ghost" onclick="SSFDownloads.openModal(\'folders\')">' + svg(IC.folder) + esc(t("foldersBtn")) + "</button>" : "") +
            (manage ? '<button class="dl-btn hero-ghost" onclick="SSFDownloads.openModal(\'categories\')">' + svg(IC.tag) + esc(t("catsBtn")) + "</button>" : "") +
            (isMainAdmin() ? '<button class="dl-btn hero-ghost" onclick="SSFDownloads.openModal(\'perms\')">' + svg(IC.shield) + esc(t("permsBtn")) + "</button>" : "") +
            (isMainAdmin() ? '<button class="dl-btn hero-ghost" onclick="SSFDownloads.openModal(\'audit\')">' + svg(IC.audit) + esc(t("auditBtn")) + "</button>" : "") +
          "</div>" +
        "</div>" +

        '<div class="dl-kpis">' +
          '<div class="dl-kpi"><span class="dl-kpi-label">' + esc(t("kpiTotal")) + '</span><span class="dl-kpi-val">' + allVisible.length + "</span></div>" +
          '<div class="dl-kpi"><span class="dl-kpi-label">' + esc(t("kpiPublished")) + '</span><span class="dl-kpi-val">' + pubCount + "</span></div>" +
          (manage
            ? '<div class="dl-kpi"><span class="dl-kpi-label">' + esc(t("kpiDrafts")) + '</span><span class="dl-kpi-val">' + draftCount + "</span></div>"
            : '<div class="dl-kpi"><span class="dl-kpi-label">' + esc(t("accessMode")) + '</span><span class="dl-kpi-val" style="font-size:17px;padding-top:4px">' + esc(t("viewDownloadMode")) + "</span></div>") +
          '<div class="dl-kpi"><span class="dl-kpi-label">' + esc(t("kpiFolders")) + '</span><span class="dl-kpi-val">' + state.folders.length + " / " + state.categories.length + "</span></div>" +
        "</div>" +

        '<div class="dl-layout">' +
          '<aside class="dl-panel">' +
            '<div class="dl-panel-head"><h3>' + esc(t("foldersTitle")) + "</h3></div>" +
            '<div class="dl-folder-list">' +
              '<button class="dl-folder-item ' + (state.selectedFolder === "all" ? "active" : "") + '" onclick="SSFDownloads.setFolder(\'all\')">' +
                '<span class="dl-folder-left">' + svg(IC.folder) + "<span>" + esc(t("allFolders")) + '</span></span><span class="dl-count">' + allVisible.length + "</span>" +
              "</button>" +
              state.folders.map(function (f) {
                var cnt = allVisible.filter(function (d) { return d.folderId === f.id; }).length;
                return '<button class="dl-folder-item ' + (state.selectedFolder === f.id ? "active" : "") + '" onclick="SSFDownloads.setFolder(\'' + esc(f.id) + '\')">' +
                  '<span class="dl-folder-left">' + svg(IC.folder) + "<span>" + esc(f.name) + '</span></span><span class="dl-count">' + cnt + "</span>" +
                "</button>";
              }).join("") +
            "</div>" +
          "</aside>" +

          '<section>' +
            '<div class="dl-toolbar">' +
              '<div class="dl-search-row">' +
                '<div class="dl-search-box">' + svg(IC.search) +
                  '<input class="dl-input" id="dlSearchInput" placeholder="' + esc(t("searchPh")) + '" value="' + esc(state.searchQuery) + '" oninput="SSFDownloads.setSearch(this.value)">' +
                "</div>" +
                '<select class="dl-select" style="width:auto;min-width:160px" onchange="SSFDownloads.setSort(this.value)">' +
                  '<option value="newest" ' + (state.sortBy === "newest" ? "selected" : "") + ">" + esc(t("sortNewest")) + "</option>" +
                  '<option value="oldest" ' + (state.sortBy === "oldest" ? "selected" : "") + ">" + esc(t("sortOldest")) + "</option>" +
                  '<option value="title" ' + (state.sortBy === "title" ? "selected" : "") + ">" + esc(t("sortTitle")) + "</option>" +
                "</select>" +
              "</div>" +
              '<div class="dl-cat-pills">' +
                '<button class="dl-pill-btn ' + (state.selectedCategory === "all" ? "active" : "") + '" onclick="SSFDownloads.setCategory(\'all\')">' + esc(t("allCats")) + "</button>" +
                state.categories.map(function (c) {
                  return '<button class="dl-pill-btn ' + (state.selectedCategory === c ? "active" : "") + '" onclick="SSFDownloads.setCategory(\'' + esc(c) + '\')">' + esc(c) + "</button>";
                }).join("") +
              "</div>" +
            "</div>" +

            (list.length ? '<div class="dl-grid">' + list.map(function (d) {
              var fObj = state.folders.find(function (f) { return f.id === d.folderId; });
              return (
                '<article class="dl-card ' + (d.published ? "" : "draft") + '">' +
                  '<div class="dl-card-top">' +
                    '<div class="dl-pdf-icon"><span>PDF</span><span>' + d.sizeKb + 'K</span></div>' +
                    '<div class="dl-card-title-wrap">' +
                      '<h4 class="dl-card-title">' + esc(d.title) + "</h4>" +
                      '<div class="dl-badges">' +
                        '<span class="dl-badge">' + esc(d.category) + "</span>" +
                        '<span class="dl-badge blue">' + esc(fObj ? fObj.name : t("emptyFolder")) + "</span>" +
                        (manage ? '<span class="dl-badge ' + (d.published ? "" : "amber") + '">' + esc(d.published ? t("publishedBadge") : t("draftBadge")) + "</span>" : "") +
                      "</div>" +
                    "</div>" +
                  "</div>" +
                  '<p class="dl-card-desc">' + esc(d.description) + "</p>" +
                  '<div class="dl-card-meta">' +
                    "<span>📅 " + esc(d.date) + "</span>" +
                    "<span>📄 " + esc(d.fileName) + "</span>" +
                    "<span>👤 " + esc(t("uploadedBy")) + ": " + esc(d.uploadedBy) + "</span>" +
                  "</div>" +
                  '<div class="dl-card-acts">' +
                    '<button class="dl-btn sm primary" onclick="SSFDownloads.openPreview(\'' + esc(d.id) + '\')">' + svg(IC.eye) + esc(t("preview")) + "</button>" +
                    '<button class="dl-btn sm" onclick="SSFDownloads.triggerDownload(\'' + esc(d.id) + '\')">' + svg(IC.download) + esc(t("download")) + "</button>" +
                    (manage ? '<button class="dl-btn sm" onclick="SSFDownloads.openUploadModal(\'' + esc(d.id) + '\')">' + svg(IC.edit) + esc(t("edit")) + "</button>" : "") +
                    (manage ? '<button class="dl-btn sm" onclick="SSFDownloads.openReplaceModal(\'' + esc(d.id) + '\')">' + esc(t("replace")) + "</button>" : "") +
                    (manage ? '<button class="dl-btn sm" onclick="SSFDownloads.togglePublish(\'' + esc(d.id) + '\')">' + esc(d.published ? t("unpublish") : t("publish")) + "</button>" : "") +
                    (manage ? '<button class="dl-btn sm danger" onclick="SSFDownloads.deleteDoc(\'' + esc(d.id) + '\')">' + svg(IC.trash) + esc(t("del")) + "</button>" : "") +
                  "</div>" +
                "</article>"
              );
            }).join("") + "</div>" : '<div class="dl-empty">' + esc(t("noResults")) + "</div>") +
          "</section>" +
        "</div>" +
      "</div>" +
      renderModal()
    );
  }

  function render() {
    var root = document.getElementById(state.containerId);
    if (!root) return;
    var active = document.activeElement;
    var keepSearchFocus = active && active.id === "dlSearchInput";
    var selPos = keepSearchFocus ? active.selectionStart : 0;

    root.innerHTML = canViewDownloads() ? renderAuthorizedView() : (renderLockedView() + renderModal());

    if (keepSearchFocus) {
      var el = document.getElementById("dlSearchInput");
      if (el) {
        el.focus();
        try { el.setSelectionRange(selPos, selPos); } catch (e) {}
      }
    }
    if (typeof state.onRender === "function") {
      try { state.onRender(state); } catch (e) {}
    }
  }

  function init(opts) {
    if (opts && opts.containerId) state.containerId = opts.containerId;
    if (opts && typeof opts.sandboxMode === "boolean") state.sandboxMode = opts.sandboxMode;
    if (opts && opts.lang) state.lang = opts.lang === "ml" ? "ml" : "en";
    if (opts && opts.roleKey && state.users.hasOwnProperty(opts.roleKey)) state.activeRoleKey = opts.roleKey;
    if (opts && typeof opts.onRender === "function") state.onRender = opts.onRender;
    if (opts && typeof opts.onToast === "function") state.onToast = opts.onToast;
    if (opts && typeof opts.onLanguageChange === "function") state.onLanguageChange = opts.onLanguageChange;
    render();
  }

  global.SSFDownloads = {
    init: init,
    render: render,
    getState: function () { return state; },
    setRole: setRole,
    setLanguage: setLanguage,
    toggleBearerPermission: toggleBearerPermission,
    testDirectUrl: testDirectUrl,
    setFolder: function (f) { state.selectedFolder = f; render(); },
    setCategory: function (c) { state.selectedCategory = c; render(); },
    setSearch: function (q) { state.searchQuery = q; render(); },
    setSort: function (s) { state.sortBy = s; render(); },
    openPreview: openPreview,
    triggerDownload: triggerDownload,
    openUploadModal: openUploadModal,
    openReplaceModal: openReplaceModal,
    openModal: function (type) { state.modal = { type: type }; render(); },
    closeModal: function () { state.modal = null; render(); },
    submitDocForm: submitDocForm,
    submitReplaceForm: submitReplaceForm,
    togglePublish: togglePublish,
    deleteDoc: deleteDoc,
    addCategory: addCategory,
    renameCategory: renameCategory,
    deleteCategory: deleteCategory,
    addFolder: addFolder,
    renameFolder: renameFolder,
    deleteFolder: deleteFolder,
    updateUserPerm: updateUserPerm
  };
})(window);
