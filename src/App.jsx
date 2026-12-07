// Build timestamp: 2025-11-21-v1

import { useState, useEffect, useRef } from "react";
import DisplayKeys from "./DisplayKeys.jsx";
import BackupPanel from "./BackupPanel.jsx";
import StoragePanel from "./StoragePanel.jsx";
import { Inbox, Megaphone, Send, PlusCircle, Trash2, X, LogOut, Paperclip, Download, Users, Edit, CheckCircle, XCircle, UserPlus, FileText, File, Menu, Tv } from "lucide-react";

function Card({ children, className = "", onClick }) {
  return (
    <div 
      className={`rounded-xl shadow p-2 ${className}`}
      onClick={onClick}
      style={onClick ? { cursor: 'pointer' } : {}}
    >
      {children}
    </div>
  );
}

function CardContent({ children, className = "" }) {
  return <div className={`p-4 ${className}`}>{children}</div>;
}

function Button({ children, className = "", variant, ...props }) {
  let base = "px-3 py-2 rounded font-semibold transition";
  let style = "bg-red-700 text-white hover:bg-red-800";
  if (variant === "secondary") style = "bg-white text-red-800 hover:bg-gray-100";
  else if (variant === "ghost") style = "bg-transparent hover:bg-red-700/20 text-white";
  return (
    <button className={`${base} ${style} ${className}`} {...props}>
      {children}
    </button>
  );
}

const ROLE_LABELS = {
  'firefighter': 'Firefighter',
  'repair_division': 'Repair Division',
  'alarm_division': 'Alarm Division',
  'officer': 'Officer',
  'fire_prevention': 'Fire Prevention',
  'repair_division_supervisor': 'Repair Division Supervisor',
  'training': 'Training',
  'alarm_supervisor': 'Alarm Supervisor',
  'administrative_assistant': 'Administrative Assistant',
  'fire_commissioner': 'Fire Commissioner',
  'deputy_chief': 'Deputy Chief',
  'executive_officer': 'Executive Officer',
  'fire_chief': 'Fire Chief',
  'admin': 'Admin',
  'super_user': 'Super User',
};

// "Fire Chief", or "Training, Officer" for people with several roles
const roleText = (u) =>
  (u.roles && u.roles.length > 0
    ? u.roles.map(r => ROLE_LABELS[r] || r).join(', ')
    : (ROLE_LABELS[u.role] || u.role || ''));

const originalFetch = window.fetch;
window.fetch = async (...args) => {
  const res = await originalFetch(...args);
  const url = String(args[0]);
  if (res.status === 401 && !url.includes('/api/login') && !url.includes('/api/me')) {
    localStorage.removeItem('user');
    localStorage.removeItem('currentView');
    window.location.reload();
  }
  return res;
};

export default function App() {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [showRegistration, setShowRegistration] = useState(false);
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [newPasswordValue, setNewPasswordValue] = useState("");
  const [confirmPasswordValue, setConfirmPasswordValue] = useState("");
  const [passwordChangeError, setPasswordChangeError] = useState("");
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotPasswordUsername, setForgotPasswordUsername] = useState("");
  const [forgotPasswordError, setForgotPasswordError] = useState("");
  const [forgotPasswordSuccess, setForgotPasswordSuccess] = useState(false);
  const [passwordResetRequests, setPasswordResetRequests] = useState([]);
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  
  const [regEmail, setRegEmail] = useState("");
  const [regName, setRegName] = useState("");
  const [regUsername, setRegUsername] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [regError, setRegError] = useState("");
  const [regSuccess, setRegSuccess] = useState(false);
  
  const [view, setView] = useState("bulletins");
  const [bulletins, setBulletins] = useState([]);
  const [allBulletins, setAllBulletins] = useState([]);
  const [bulletinAttachments, setBulletinAttachments] = useState({});
  const [bulletinCategory, setBulletinCategory] = useState("west-wing");
  const [displayMinutes, setDisplayMinutes] = useState(0);
  const [displayCritical, setDisplayCritical] = useState(false);
  const [adminTab, setAdminTab] = useState("users");
  const [selectedBulletinCategory, setSelectedBulletinCategory] = useState("west-wing");
  const [bulletinPermissions, setBulletinPermissions] = useState({});
  const [inbox, setInbox] = useState([]);
  const [messageAttachments, setMessageAttachments] = useState({});
  const [sent, setSent] = useState([]);
  const [users, setUsers] = useState([]);
  const [pendingUsers, setPendingUsers] = useState([]);
  const [showBulletinForm, setShowBulletinForm] = useState(false);
  const [files, setFiles] = useState([]);
  const [fileCategory, setFileCategory] = useState('all');
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [fileSearch, setFileSearch] = useState("");
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadDescription, setUploadDescription] = useState('');
  const [uploadCategory, setUploadCategory] = useState('general');
  const [bulletinTitle, setBulletinTitle] = useState("");
  const [bulletinBody, setBulletinBody] = useState("");
  const [bulletinFiles, setBulletinFiles] = useState([]);
  const [bulletinSearch, setBulletinSearch] = useState("");
  const [messageSearch, setMessageSearch] = useState("");
  const [messageTo, setMessageTo] = useState([]);
  const [messageToRoles, setMessageToRoles] = useState([]);
  const [messageRecipientSearch, setMessageRecipientSearch] = useState("");
  const [messageSubject, setMessageSubject] = useState("");
  const [messageBody, setMessageBody] = useState("");
  const [messageFiles, setMessageFiles] = useState([]);
  const [readBulletins, setReadBulletins] = useState([]);
  const [readMessages, setReadMessages] = useState([]);
  const [expandedThreads, setExpandedThreads] = useState([]);
  const [threadMessages, setThreadMessages] = useState({});
  const [replyingTo, setReplyingTo] = useState(null);
  const [selectedThread, setSelectedThread] = useState(null);
  const [quickReply, setQuickReply] = useState("");
  const [quickReplyFiles, setQuickReplyFiles] = useState([]);
  const [messageReadReceipts, setMessageReadReceipts] = useState({});
  const [showCreateUserForm, setShowCreateUserForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserName, setNewUserName] = useState("");
  const [newUserUsername, setNewUserUsername] = useState("");
  const [newUserPassword, setNewUserPassword] = useState("");
  const [newUserRoles, setNewUserRoles] = useState(["firefighter"]);
  const [resetPasswordUserId, setResetPasswordUserId] = useState(null);
  const [resetPasswordValue, setResetPasswordValue] = useState("");
  const [approvingUser, setApprovingUser] = useState(null);
  const [assignedRole, setAssignedRole] = useState("firefighter");
  const [userSearchQuery, setUserSearchQuery] = useState("");
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [editingDisplayId, setEditingDisplayId] = useState(null);
  const [editDisplayMinutes, setEditDisplayMinutes] = useState(240);
  const [editDisplayCritical, setEditDisplayCritical] = useState(false);
  const [uploadFile, setUploadFile] = useState(null);
  const messagesEndRef = useRef(null);
  const [visibleCategories, setVisibleCategories] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [fullscreenImg, setFullscreenImg] = useState(null);
  const [fullscreenPdf, setFullscreenPdf] = useState(null);
  
  useEffect(() => {
    if (user) {
      fetchAllBulletins();
      fetchBulletins('west-wing');
      fetchBulletinPermissions('west-wing');
      fetchInbox();
      fetchSent();
      fetchUsers();
      fetchReadStatus();
	  fetchVisibleCategories();
      if (user.role === 'admin' || user.role === 'super_user' || user.roles?.includes('admin') || user.roles?.includes('super_user')) {
        fetchPendingUsers();
        fetchPasswordResetRequests();
      }
	  const keepAlive = setInterval(() => {
      fetch('/api/users').catch(() => {});
    }, 14 * 60 * 1000);
    return () => clearInterval(keepAlive);
    }
  }, [user]);
  
  useEffect(() => {
    if (user && view === 'files') {
      fetchFiles();
    }
  }, [user, view, fileCategory]);

// Restore the session on page load (the server checks the session cookie)
useEffect(() => {
  const savedView = localStorage.getItem('currentView');
  localStorage.removeItem('user');
  fetch('/api/me')
    .then(res => (res.ok ? res.json() : null))
    .then(data => {
      if (data && data.id) {
        setUser(data);
        if (savedView) setView(savedView);
        // A reload shouldn't let someone skip a forced password change
        if (data.must_change_password) setShowPasswordChange(true);
      } else {
        localStorage.removeItem('currentView');
      }
    })
    .catch(() => {})
    .finally(() => setAuthChecked(true));
}, []);

// Save view whenever it changes (keep this one)
useEffect(() => {
  if (user && view) {
    localStorage.setItem('currentView', view);
  }
}, [view, user]);

// Load saved view when user logs in
useEffect(() => {
  if (user) {
    const savedView = localStorage.getItem('currentView');
    if (savedView) {
      setView(savedView);
    }
  }
}, [user]);

useEffect(() => {
  if (messagesEndRef.current) {
    messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
  }
}, [threadMessages, selectedThread]);

// Auto-mark messages as read when viewing a thread (only messages FROM others)
useEffect(() => {
  if (!user || !selectedThread || !threadMessages[selectedThread] || view !== 'inbox') return;
  
  const timer = setTimeout(() => {
    const unreadInThread = threadMessages[selectedThread].filter(
      msg => !readMessages.includes(msg.id) && msg.sender_id !== user.id
    );
    
    unreadInThread.forEach(msg => {
      markMessageAsRead(msg.id);
    });
  }, 500);
  
  return () => clearTimeout(timer);
}, [selectedThread, threadMessages, user?.id]);

const fetchAllBulletins = async () => {
  try {
    const res = await fetch(`/api/bulletins/all?userId=${user.id}`);
    const data = await res.json();
    setAllBulletins(Array.isArray(data) ? data : []);
  } catch (err) {
    console.error('Error fetching all bulletins:', err);
    setAllBulletins([]);
  }
};
  
  
// Poll for new messages and read receipts every 10 seconds
useEffect(() => {
  if (!user) return;
  
  const interval = setInterval(() => {
    fetchInbox();
    // Refresh read receipts for selected thread
    if (selectedThread) {
      fetchReadReceipts(selectedThread);
    }
  }, 10000); // Poll every 10 seconds
  
  return () => clearInterval(interval);
}, [user, selectedThread]);

  const fetchReadStatus = async () => {
    try {
      const res = await fetch(`/api/read-status/${user.id}`);
      const data = await res.json();
      setReadBulletins(data.bulletins || []);
      setReadMessages(data.messages || []);
    } catch (err) {
      console.error('Error fetching read status:', err);
    }
  };

 const markBulletinAsRead = async (bulletinId) => {
  
  if (readBulletins.includes(bulletinId)) {
    return;
  }
  
  try {
    const res = await fetch('/api/bulletins/mark-read', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: user.id, bulletinId })
    });

    
    setReadBulletins(prev => [...prev, bulletinId]);
    fetchAllBulletins();
  } catch (err) {
    console.error('Error marking bulletin as read:', err);
  }
};

  const markMessageAsRead = async (messageId) => {
    if (readMessages.includes(messageId)) return;
    
    try {
      await fetch('/api/messages/mark-read', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, messageId })
      });
      setReadMessages(prev => [...prev, messageId]);
    } catch (err) {
      console.error('Error marking message as read:', err);
    }
  };

const handleLogin = async () => {
    setLoginError("");
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: loginUsername, password: loginPassword })
      });
      const data = await res.json();
      
      if (data.success) {
        setUser(data.user);
        setLoginUsername("");
        setLoginPassword("");
        
        // Check if user must change password
        if (data.user.must_change_password) {
          setShowPasswordChange(true);
        }
      } else {
        setLoginError(data.error || "Invalid username or password");
      }
    } catch (err) {
      setLoginError("Login failed. Please try again.");
    }
  };

const handlePasswordChange = async () => {
    setPasswordChangeError("");
    
    if (!newPasswordValue.trim() || !confirmPasswordValue.trim()) {
      setPasswordChangeError("Please enter and confirm your new password");
      return;
    }
    
    if (newPasswordValue !== confirmPasswordValue) {
      setPasswordChangeError("Passwords do not match");
      return;
    }
    
        if (newPasswordValue.length < 8) {
      setPasswordChangeError("Password must be at least 8 characters");
      return;
    }
    
    try {
      const res = await fetch('/api/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          newPassword: newPasswordValue
        })
      });
      const data = await res.json();
      
      if (data.success) {
        setShowPasswordChange(false);
        setNewPasswordValue("");
        setConfirmPasswordValue("");
        // Update user object to reflect password changed
        setUser({...user, must_change_password: false});
        alert('Password changed successfully!');
      } else {
        setPasswordChangeError(data.error || "Failed to change password");
      }
    } catch (err) {
      setPasswordChangeError("Failed to change password. Please try again.");
    }
  };

const handleForgotPassword = async () => {
    setForgotPasswordError("");
    
    if (!forgotPasswordUsername.trim()) {
      setForgotPasswordError("Please enter your username");
      return;
    }
    
    try {
      const res = await fetch('/api/request-password-reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: forgotPasswordUsername })
      });
      const data = await res.json();
      
      if (data.success) {
        setForgotPasswordSuccess(true);
      } else {
        setForgotPasswordError(data.error || "Failed to submit request");
      }
    } catch (err) {
      setForgotPasswordError("Failed to submit request. Please try again.");
    }
  };

  const handleResolveResetRequest = async (requestId, userId) => {
    await resolvePasswordResetRequest(requestId, user.id);
    setResetPasswordUserId(userId);
    fetchPasswordResetRequests();
  };

  const handleDismissResetRequest = async (requestId) => {
    if (!confirm('Dismiss this password reset request?')) return;
    
    try {
      const res = await fetch(`/api/admin/password-reset-requests/${requestId}/dismiss`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminUserId: user.id })
      });
      const data = await res.json();
      
      if (data.success) {
        fetchPasswordResetRequests();
      }
    } catch (err) {
      console.error('Error dismissing request:', err);
    }
  };

  const resolvePasswordResetRequest = async (requestId, adminUserId) => {
    try {
      await fetch(`/api/admin/password-reset-requests/${requestId}/resolve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminUserId })
      });
    } catch (err) {
      console.error('Error resolving request:', err);
    }
  };
  
  const handleRegister = async () => {
    setRegError("");
    
    if (!regEmail || !regName || !regUsername || !regPassword || !regConfirmPassword) {
      setRegError("All fields are required");
      return;
    }
    
    if (regPassword !== regConfirmPassword) {
      setRegError("Passwords do not match");
      return;
    }
    
        if (regPassword.length < 8) {
      setRegError("Password must be at least 8 characters");
      return;
    }
    
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: regEmail,
          name: regName,
          username: regUsername,
          password: regPassword
        })
      });
      const data = await res.json();
      
      if (data.success) {
        setRegSuccess(true);
        setRegEmail("");
        setRegName("");
        setRegUsername("");
        setRegPassword("");
        setRegConfirmPassword("");
      } else {
        setRegError(data.error || "Registration failed");
      }
    } catch (err) {
      setRegError("Registration failed. Please try again.");
    }
  };

const handleDeleteAccount = async () => {
  if (deleteConfirmText !== 'DELETE') return;
  const password = window.prompt('Enter your password to confirm:');
  if (!password) return;
  try {
    const res = await fetch('/api/account/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      alert(data.error || 'Could not delete account');
      return;
    }
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('currentView');
    window.location.reload();
  } catch (err) {
    alert('Could not delete account');
  }
};

const handleLogout = async () => {
  try { await fetch('/api/logout', { method: 'POST' }); } catch (err) {}
  setUser(null);
  localStorage.removeItem('user');
  localStorage.removeItem('currentView');  // ADD THIS LINE
    setView("bulletins");
  window.location.reload();
};

  const fetchPendingUsers = async () => {
    try {
      const res = await fetch(`/api/admin/pending-users?requestingUserId=${user.id}`);
      const data = await res.json();
      setPendingUsers(data);
    } catch (err) {
      console.error('Error fetching pending users:', err);
    }
  };

const fetchPasswordResetRequests = async () => {
    try {
      const res = await fetch(`/api/admin/password-reset-requests?requestingUserId=${user.id}`);
      const data = await res.json();
      setPasswordResetRequests(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error fetching password reset requests:', err);
      setPasswordResetRequests([]);
    }
  };
  
  const handleApproveUser = async () => {
    if (!approvingUser || !assignedRole) return;
    
    try {
      const res = await fetch(`/api/admin/approve-user/${approvingUser.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          assignedRole: assignedRole,
          requestingUserId: user.id
        })
      });
      const data = await res.json();
      
      if (data.success) {
        setApprovingUser(null);
        setAssignedRole("firefighter");
        fetchPendingUsers();
        fetchUsers();
        alert('User approved successfully');
      } else if (data.error) {
        alert(data.error);
      }
    } catch (err) {
      console.error('Error approving user:', err);
      alert('Failed to approve user');
    }
  };

  const handleRejectUser = async (userId) => {
    if (!confirm('Reject this user registration?')) return;
    
    try {
      const res = await fetch(`/api/admin/reject-user/${userId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestingUserId: user.id
        })
      });
      const data = await res.json();
      
      if (data.success) {
        fetchPendingUsers();
        alert('User registration rejected');
      } else if (data.error) {
        alert(data.error);
      }
    } catch (err) {
      console.error('Error rejecting user:', err);
      alert('Failed to reject user');
    }
  };

const fetchBulletins = async (category = 'west-wing') => {
  try {
    const url = `/api/bulletins/category/${category}?userId=${user.id}`;
    console.log('Fetching URL:', url);
    
    const res = await fetch(url);
    console.log('Response status:', res.status);
    
    const data = await res.json();
    console.log('Data received:', data);
    
    const safeData = Array.isArray(data) ? data : [];
    console.log('Data length:', safeData.length);
    
    setBulletins(safeData);
    
    safeData.forEach(bulletin => fetchBulletinAttachments(bulletin.id));
  } catch (err) {
    console.error('Error fetching bulletins:', err);
    setBulletins([]);
  }
};

  const fetchBulletinPermissions = async (category) => {
    try {
      const res = await fetch(`/api/bulletins/permissions/${category}?userId=${user.id}`);
      const data = await res.json();
      setBulletinPermissions(data);
    } catch (err) {
      console.error('Error fetching permissions:', err);
    }
  };

  const fetchBulletinAttachments = async (bulletinId) => {
    try {
      const res = await fetch(`/api/bulletins/${bulletinId}/attachments`);
      const data = await res.json();
      // Resolve Cloudinary URLs for each attachment
      const resolved = await Promise.all(data.map(async (att) => {
        if (att.file_path?.startsWith('http')) return { ...att, resolvedUrl: att.file_path };
        try {
          const r = await fetch(`/api/bulletins/${bulletinId}/attachments/${att.id}`);
          const j = await r.json();
          return { ...att, resolvedUrl: j.url || att.file_path };
        } catch { return { ...att, resolvedUrl: att.file_path }; }
      }));
      setBulletinAttachments(prev => ({ ...prev, [bulletinId]: resolved }));
    } catch (err) {
      console.error('Error fetching bulletin attachments:', err);
    }
  };
  
  const fetchVisibleCategories = async () => {
  const categories = ['west-wing', 'training', 'fire-prevention', 'repair-division', 'alarm-division', 'commissioners'];
  const visible = [];
  
  for (const category of categories) {
    try {
      const res = await fetch(`/api/bulletins/can-view/${category}?userId=${user.id}`);
      const data = await res.json();
      if (data.canView) {
        visible.push(category);
      }
    } catch (err) {
      console.error(`Error checking permission for ${category}:`, err);
    }
  }
  
  setVisibleCategories(visible);
};

const fetchInbox = async () => {
  try {
    const res = await fetch(`/api/messages/inbox/${user.id}`);
    const data = await res.json();
    const safeData = Array.isArray(data) ? data : [];
    setInbox(safeData);
    
    safeData.forEach(msg => fetchMessageAttachments(msg.id));
  } catch (err) {
    console.error('Error fetching inbox:', err);
    setInbox([]);
  }
};

  const fetchMessageAttachments = async (messageId) => {
    try {
      const res = await fetch(`/api/messages/${messageId}/attachments`);
      const data = await res.json();
      const resolved = await Promise.all(data.map(async (att) => {
        if (att.file_path?.startsWith('http')) return { ...att, resolvedUrl: att.file_path };
        try {
          const r = await fetch(`/api/messages/${messageId}/attachments/${att.id}`);
          const j = await r.json();
          return { ...att, resolvedUrl: j.url || att.file_path };
        } catch { return { ...att, resolvedUrl: att.file_path }; }
      }));
      setMessageAttachments(prev => ({ ...prev, [messageId]: resolved }));
    } catch (err) {
      console.error('Error fetching message attachments:', err);
    }
  };
  
const fetchThreadMessages = async (threadId, forceRefresh = false) => {
  if (threadMessages[threadId] && !forceRefresh) return;
  
  try {
    const res = await fetch(`/api/messages/thread/${threadId}?userId=${user.id}`);
    const data = await res.json();
    setThreadMessages(prev => ({ ...prev, [threadId]: data }));
    
    data.forEach(msg => fetchMessageAttachments(msg.id));
    
    // Fetch read receipts for this thread
    fetchReadReceipts(threadId);
  } catch (err) {
    console.error('Error fetching thread messages:', err);
  }
};

const fetchReadReceipts = async (threadId) => {
  try {
    const res = await fetch(`/api/messages/thread/${threadId}/read-receipts?userId=${user.id}`);
    const data = await res.json();
    setMessageReadReceipts(prev => ({ ...prev, ...data }));
  } catch (err) {
    console.error('Error fetching read receipts:', err);
  }
};

const fetchMessageReadReceipts = async (messageId) => {
  try {
    const res = await fetch(`/api/messages/${messageId}/read-receipts`);
    const data = await res.json();
    setMessageReadReceipts(prev => ({ ...prev, [messageId]: data }));
  } catch (err) {
    console.error('Error fetching read receipts:', err);
  }
};

const toggleThread = (threadId) => {
  if (expandedThreads.includes(threadId)) {
    setExpandedThreads(prev => prev.filter(id => id !== threadId));
  } else {
    setExpandedThreads(prev => [...prev, threadId]);
    fetchThreadMessages(threadId);
  }
};

  const fetchSent = async () => {
    try {
      const res = await fetch(`/api/messages/sent/${user.id}`);
      const data = await res.json();
      setSent(data);
    } catch (err) {
      console.error('Error fetching sent:', err);
    }
  };

const fetchUsers = async () => {
  try {
    const res = await fetch('/api/users');
    const data = await res.json();
    const safeData = Array.isArray(data) ? data : [];
    setUsers(safeData.filter(u => u.status === 'active'));
  } catch (err) {
    console.error('Error fetching users:', err);
    setUsers([]);
  }
};

// Files functions
  const fetchFiles = async () => {
    try {
      const url = fileCategory === 'all' 
        ? `/api/files?userId=${user.id}`
        : `/api/files?userId=${user.id}&category=${fileCategory}`;
      
      const res = await fetch(url);
      const data = await res.json();
      setFiles(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error fetching files:', err);
      setFiles([]);
    }
  };

  const handleUploadFile = async () => {
    if (!uploadTitle.trim() || !uploadFile) {
      return;
    }

    try {
      const formData = new FormData();
      formData.append('userId', user.id);
      formData.append('title', uploadTitle);
      formData.append('description', uploadDescription);
      formData.append('category', uploadCategory);
      formData.append('file', uploadFile);

      const res = await fetch('/api/files', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      
      if (data.success) {
        setUploadTitle('');
        setUploadDescription('');
        setUploadFile(null);
        setShowUploadForm(false);
        fetchFiles();
        alert('File uploaded successfully');
      }
    } catch (err) {
      console.error('Error uploading file:', err);
      alert('Failed to upload file');
    }
  };

  const handleDeleteFile = async (fileId) => {
    if (!confirm('Delete this file?')) return;

    try {
      const res = await fetch(`/api/files/${fileId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id })
      });
      const data = await res.json();
      
      if (data.success) {
        fetchFiles();
      }
    } catch (err) {
      console.error('Error deleting file:', err);
      alert('Failed to delete file');
    }
  };
  
const handlePostBulletin = async () => {
  if (!bulletinTitle.trim() || !bulletinBody.trim()) return;

  try {
    const formData = new FormData();
    formData.append('title', bulletinTitle);
    formData.append('body', bulletinBody);
    formData.append('category', bulletinCategory);
    formData.append('displayMinutes', bulletinCategory === 'commissioners' ? 0 : displayMinutes);
    formData.append('displayCritical', displayCritical && displayMinutes > 0 && bulletinCategory !== 'commissioners' ? 'true' : 'false');
    formData.append('userId', user.id);

    bulletinFiles.forEach(file => {
      formData.append('files', file);
    });

    const res = await fetch('/api/bulletins', {
      method: 'POST',
      body: formData
    });
    const data = await res.json();

    if (data.success) {
      setBulletinTitle("");
      setBulletinBody("");
            setBulletinFiles([]);
      setDisplayMinutes(0);
	  setDisplayCritical(false);
      setShowBulletinForm(false);
      fetchBulletins(selectedBulletinCategory);
      fetchAllBulletins();
    } else if (data.error) {
      alert(data.error);
    }
  } catch (err) {
    console.error('Error posting bulletin:', err);
  }
};

  const isOnDisplay = (b) => !!b.display_until && new Date(b.display_until) > new Date();

  const canEditDisplay = (b) =>
    b.category !== 'commissioners' &&
    (bulletinPermissions.canPost || user.role === 'admin' || user.role === 'super_user' ||
      user.roles?.includes('admin') || user.roles?.includes('super_user') || b.author_id === user.id);

  // Put an already-posted bulletin on the firehouse displays (minutes = 0 removes it)
  const saveDisplay = async (bulletinId, minutes) => {
    try {
      const res = await fetch(`/api/bulletins/${bulletinId}/display`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ displayMinutes: minutes, displayCritical: minutes > 0 && editDisplayCritical })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setEditingDisplayId(null);
        fetchBulletins(selectedBulletinCategory);
      } else {
        alert(data.error || 'Could not update the firehouse displays');
      }
    } catch (err) {
      alert('Could not update the firehouse displays');
    }
  };

  const handleDeleteBulletin = async (bulletinId) => {
    if (!confirm('Delete this bulletin?')) return;

    try {
      const res = await fetch(`/api/bulletins/${bulletinId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id })
      });
      const data = await res.json();
      
      if (data.success) {
        fetchBulletins(selectedBulletinCategory);
        fetchAllBulletins();
      } else if (data.error) {
        alert(data.error);
      }
    } catch (err) {
      console.error('Error deleting bulletin:', err);
    }
  };

const handleDeleteMessage = async (messageId) => {
  if (!confirm('Delete this conversation?')) return;

  try {
    const res = await fetch(`/api/messages/${messageId}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: user.id })
    });
    const data = await res.json();
    
        if (data.success) {
      // Drop the cached copy so a later reply doesn't open to stale messages
      setThreadMessages(prev => {
        const updated = { ...prev };
        delete updated[selectedThread];
        return updated;
      });
      setSelectedThread(null);
      fetchInbox();
    } else {
      alert('Failed to delete conversation');
    }
  } catch (err) {
    console.error('Error deleting message:', err);
  }
};

const handleSendMessage = async () => {
  let allRecipients = [...messageTo];
  
  for (const role of messageToRoles) {
    try {
      const res = await fetch(`/api/users/by-role/${role}`);
      const roleUsers = await res.json();
      const roleUserIds = roleUsers.map(u => u.id);
      allRecipients = [...allRecipients, ...roleUserIds];
    } catch (err) {
      console.error(`Error fetching users for role ${role}:`, err);
    }
  }
  
  allRecipients = [...new Set(allRecipients)];
  
  if (allRecipients.length === 0 || !messageSubject.trim() || !messageBody.trim()) return;

  try {
    const formData = new FormData();
    formData.append('senderId', user.id);
    formData.append('to', JSON.stringify(allRecipients));
    formData.append('subject', messageSubject);
    formData.append('body', messageBody);
    
    if (replyingTo) {
      formData.append('threadId', replyingTo.thread_id || replyingTo.id);
      formData.append('parentMessageId', replyingTo.id);
    }
    
    messageFiles.forEach(file => {
      formData.append('files', file);
    });

    const res = await fetch('/api/messages', {
      method: 'POST',
      body: formData
    });
    const data = await res.json();
    
    if (data.success) {
      const currentThreadId = replyingTo?.thread_id || replyingTo?.id;
      
      setMessageTo([]);
      setMessageToRoles([]);
      setMessageRecipientSearch("");
      setMessageSubject("");
      setMessageBody("");
      setMessageFiles([]);
      setReplyingTo(null);
      
      alert('Message sent successfully!');
      setView('inbox');
      fetchInbox();
      
      if (currentThreadId) {
        setThreadMessages(prev => {
          const updated = {...prev};
          delete updated[currentThreadId];
          return updated;
        });
        fetchThreadMessages(currentThreadId);
      }
    }
  } catch (err) {
    console.error('Error sending message:', err);
  }
};

const handleQuickReply = async () => {
  if (!quickReply.trim() || !selectedThread) return;
  
  const currentThread = inbox.find(m => m.thread_id === selectedThread);
  if (!currentThread) return;
  
  try {
    const formData = new FormData();
    formData.append('senderId', user.id);
    formData.append('to', JSON.stringify([currentThread.sender_id]));
    formData.append('subject', currentThread.subject.startsWith('Re: ') ? currentThread.subject : 'Re: ' + currentThread.subject);
    formData.append('body', quickReply);
    formData.append('threadId', selectedThread);
    formData.append('parentMessageId', currentThread.id);
    
    quickReplyFiles.forEach(file => {
      formData.append('files', file);
    });

    const res = await fetch('/api/messages', {
      method: 'POST',
      body: formData
    });
    const data = await res.json();
    
    if (data.success) {
      setQuickReply("");
      setQuickReplyFiles([]);
      
      // Mark the message we just sent as read immediately
      if (data.messageId) {
        markMessageAsRead(data.messageId);
      }
      
      // Clear cache and refetch
      setThreadMessages(prev => {
        const updated = {...prev};
        delete updated[selectedThread];
        return updated;
      });
      
      setTimeout(() => {
        fetchThreadMessages(selectedThread, true);
        fetchInbox();
      }, 200);
    }
  } catch (err) {
    console.error('Error sending reply:', err);
  }
};

const toggleRecipient = (userId) => {
  setMessageTo(prev => 
    prev.includes(userId) 
      ? prev.filter(id => id !== userId)
      : [...prev, userId]
  );
};

const toggleRole = (role) => {
  setMessageToRoles(prev =>
    prev.includes(role)
      ? prev.filter(r => r !== role)
      : [...prev, role]
  );
};

const selectAllRecipients = () => {
  const filteredUsers = users.filter(u => {
    if (!messageRecipientSearch) return true;
    const query = messageRecipientSearch.toLowerCase();
    return (
      u.name.toLowerCase().includes(query) ||
      u.username.toLowerCase().includes(query) ||
      (u.roles && u.roles.some(r => ROLE_LABELS[r]?.toLowerCase().includes(query)))
    );
  });
  setMessageTo(filteredUsers.map(u => u.id));
};

const clearAllRecipients = () => {
  setMessageTo([]);
  setMessageToRoles([]);
};

const handleBulletinFileChange = (e) => {
  const files = Array.from(e.target.files);
  setBulletinFiles(prev => [...prev, ...files]);
};

const handleMessageFileChange = (e) => {
  const files = Array.from(e.target.files);
  setMessageFiles(prev => [...prev, ...files]);
};

const removeBulletinFile = (index) => {
  setBulletinFiles(prev => prev.filter((_, i) => i !== index));
};

const removeMessageFile = (index) => {
  setMessageFiles(prev => prev.filter((_, i) => i !== index));
};

  const handleUpdateUser = async () => {
    if (!editingUser) return;

    try {
      const res = await fetch(`/api/admin/users/${editingUser.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: editingUser.email,
          name: editingUser.name,
          username: editingUser.username,
          roles: editingUser.roles,
          requestingUserId: user.id
        })
      });
const data = await res.json();

if (data.success) {
  alert('Profile successfully updated');
  window.location.reload();
      } else if (data.error) {
        alert(data.error);
      }
    } catch (err) {
      console.error('Error updating user:', err);
      alert('Failed to update user');
    }
  };

  const toggleUserRole = (role) => {
    if (editingUser) {
      const currentRoles = editingUser.roles || [editingUser.role];
      const newRoles = currentRoles.includes(role)
        ? currentRoles.filter(r => r !== role)
        : [...currentRoles, role];
      
      if (newRoles.length === 0) {
        alert('User must have at least one role');
        return;
      }
      
      setEditingUser({...editingUser, roles: newRoles});
    }
  };

  const toggleNewUserRole = (role) => {
    const newRoles = newUserRoles.includes(role)
      ? newUserRoles.filter(r => r !== role)
      : [...newUserRoles, role];
    
    if (newRoles.length === 0) {
      alert('User must have at least one role');
      return;
    }
    
    setNewUserRoles(newRoles);
  };

const handleDeleteUser = async (userId) => {
  
  if (!confirm('Are you sure you want to delete this user? This action cannot be undone.')) return;

  try {
    const res = await fetch(`/api/admin/users/${userId}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ requestingUserId: user.id })
    });
    const data = await res.json();
    
    
    if (data.success) {
      fetchUsers();
      alert('User deleted successfully');
    } else if (data.error) {
      alert(data.error);
    }
  } catch (err) {
    console.error('Error deleting user:', err);
    alert('Failed to delete user');
  }
};

  const handleResetPassword = async () => {
    if (!resetPasswordValue.trim()) {
      alert('Please enter a new password');
      return;
    }

    try {
      const res = await fetch(`/api/admin/users/${resetPasswordUserId}/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          newPassword: resetPasswordValue,
          requestingUserId: user.id
        })
      });
      const data = await res.json();
      
      if (data.success) {
        setResetPasswordUserId(null);
        setResetPasswordValue("");
        alert('Password reset successfully');
      } else if (data.error) {
        alert(data.error);
      }
    } catch (err) {
      console.error('Error resetting password:', err);
      alert('Failed to reset password');
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };
  
  const handleDownload = async (e, url, filename) => {
    e.stopPropagation();
    const response = await fetch(url);
    const blob = await response.blob();
    const blobUrl = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(blobUrl);
  };

  const isImageFile = (filename, mimeType) => {
    if (mimeType?.startsWith('image/')) return true;
    const ext = filename.split('.').pop().toLowerCase();
    return ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg'].includes(ext);
  };

  const isPDFFile = (filename, mimeType) => {
    if (mimeType === 'application/pdf') return true;
    return filename.toLowerCase().endsWith('.pdf');
  };

  const isVideoFile = (filename, mimeType) => {
    if (mimeType?.startsWith('video/')) return true;
    const ext = filename.split('.').pop().toLowerCase();
    return ['mp4', 'mov', 'webm', 'avi', 'mkv'].includes(ext);
  };

  const getFileIcon = (filename) => {
    const ext = filename.split('.').pop().toLowerCase();
    if (['doc', 'docx'].includes(ext)) return <FileText className="h-5 w-5 text-blue-600" />;
    if (['xls', 'xlsx'].includes(ext)) return <FileText className="h-5 w-5 text-green-600" />;
    if (['ppt', 'pptx'].includes(ext)) return <FileText className="h-5 w-5 text-orange-600" />;
    if (['zip', 'rar', '7z'].includes(ext)) return <File className="h-5 w-5 text-yellow-600" />;
    return <File className="h-5 w-5 text-gray-600" />;
  };

  const handleCategoryChange = (category) => {
    setSelectedBulletinCategory(category);
    fetchBulletins(category);
    fetchBulletinPermissions(category);
  };

  const hasUnreadInCategory = (category) => {
    return allBulletins.some(b => 
      b.category === category && !readBulletins.includes(b.id)
    );
  };
  
if (!authChecked) return null;

if (!user) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="flex items-center gap-8 max-w-6xl">
        {/* Left Image */}
        <div className="hidden lg:block">
          <img 
            src="/seal.png" 
            alt="Fire Department Left" 
            className="w-96 h-auto rounded-lg"
          />
        </div>

        {/* Login Card */}
        <Card className="w-96 bg-white">
          <CardContent className="bg-white">
            <div className="text-center mb-6">
              <h1 className="text-3xl font-bold text-red-800">Holyoke Fire Connect</h1>
              <p className="text-gray-600 mt-2">Fire Department Communications</p>
            </div>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Username"
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                className="w-full p-3 border rounded"
              />
              <input
                type="password"
                placeholder="Password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                className="w-full p-3 border rounded"
              />
              {loginError && (
                <p className="text-red-600 text-sm">{loginError}</p>
              )}
              <Button onClick={handleLogin} className="w-full bg-red-800 text-white hover:bg-red-900">
                Login
              </Button>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => setShowRegistration(true)}
                  className="w-full text-sm text-gray-600 hover:text-gray-800 flex items-center justify-center gap-2"
                >
                  <UserPlus className="h-4 w-4" />
                  New User? Register Here
                </button>
                <button
                  onClick={() => setShowForgotPassword(true)}
                  className="w-full text-sm text-blue-600 hover:text-blue-800 flex items-center justify-center gap-2"
                >
                  Forgot Password?
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Right Image */}
        <div className="hidden lg:block">
          <img 
            src="/patch.png" 
            alt="Fire Department Right" 
            className="w-96 h-auto rounded-lg"
          />
        </div>
      </div>



      {/* Registration Modal */}
      {showRegistration && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md bg-white">
            <CardContent className="bg-white">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-red-800">User Registration</h1>
                  <p className="text-gray-600 text-sm">Holyoke Fire Connect</p>
                </div>
                <button onClick={() => {
                  setShowRegistration(false);
                  setRegSuccess(false);
                  setRegError("");
                }}>
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              {regSuccess ? (
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded p-4 text-center">
                    <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-2" />
                    <p className="text-green-800 font-semibold">Registration Submitted!</p>
                    <p className="text-sm text-gray-600 mt-2">
                      Your account is pending admin approval. You'll be able to log in once an administrator approves your registration.
                    </p>
                  </div>
                  <Button
                    onClick={() => {
                      setShowRegistration(false);
                      setRegSuccess(false);
                    }}
                    className="w-full bg-red-800 text-white hover:bg-red-900"
                  >
                    Close
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <input
                    type="email"
                    placeholder="Email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full p-3 border rounded"
                  />
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full p-3 border rounded"
                  />
                  <input
                    type="text"
                    placeholder="Username"
                    value={regUsername}
                    onChange={(e) => setRegUsername(e.target.value)}
                    className="w-full p-3 border rounded"
                  />
                  <input
                    type="password"
                    placeholder="Password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    className="w-full p-3 border rounded"
                  />
                  <input
                    type="password"
                    placeholder="Confirm Password"
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleRegister()}
                    className="w-full p-3 border rounded"
                  />
                  {regError && (
                    <p className="text-red-600 text-sm">{regError}</p>
                  )}
                  <Button
                    onClick={handleRegister}
                    className="w-full bg-red-800 text-white hover:bg-red-900"
                  >
                    Register
                  </Button>
                  <button
                    onClick={() => {
                      setShowRegistration(false);
                      setRegError("");
                    }}
                    className="w-full text-sm text-gray-600 hover:text-gray-800"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
	  {/* Forgot Password Modal */}
      {showForgotPassword && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md bg-white">
            <CardContent className="bg-white">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-red-800">Forgot Password</h1>
                  <p className="text-gray-600 text-sm">Request a password reset</p>
                </div>
                <button onClick={() => {
                  setShowForgotPassword(false);
                  setForgotPasswordSuccess(false);
                  setForgotPasswordError("");
                  setForgotPasswordUsername("");
                }}>
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              {forgotPasswordSuccess ? (
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded p-4 text-center">
                    <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-2" />
                    <p className="text-green-800 font-semibold">Request Submitted!</p>
                    <p className="text-sm text-gray-600 mt-2">
                      An administrator has been notified of your password reset request. They will assist you shortly.
                    </p>
                  </div>
                  <Button
                    onClick={() => {
                      setShowForgotPassword(false);
                      setForgotPasswordSuccess(false);
                      setForgotPasswordUsername("");
                    }}
                    className="w-full bg-red-800 text-white hover:bg-red-900"
                  >
                    Close
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm text-gray-600">
                    Enter your username and we'll notify an administrator to reset your password.
                  </p>
                  <input
                    type="text"
                    placeholder="Username"
                    value={forgotPasswordUsername}
                    onChange={(e) => setForgotPasswordUsername(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleForgotPassword()}
                    className="w-full p-3 border rounded"
                  />
                  {forgotPasswordError && (
                    <p className="text-red-600 text-sm">{forgotPasswordError}</p>
                  )}
                  <Button
                    onClick={handleForgotPassword}
                    className="w-full bg-red-800 text-white hover:bg-red-900"
                  >
                    Submit Request
                  </Button>
                  <button
                    onClick={() => {
                      setShowForgotPassword(false);
                      setForgotPasswordError("");
                      setForgotPasswordUsername("");
                    }}
                    className="w-full text-sm text-gray-600 hover:text-gray-800"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

  // MAIN APP - This should be the final return of the component
  const canPostBulletins = bulletinPermissions.canPost;
  const canDeleteBulletins = bulletinPermissions.canDelete;
  

    return (
    <div className="h-screen bg-gray-100 flex overflow-hidden">


      {/* Sidebar Navigation */}
      <div className="hidden lg:block w-64 bg-red-800 text-white h-screen overflow-y-auto p-6 flex flex-col">
        <div className="mb-12">
          <h1 className="text-xl font-bold">Holyoke Fire Connect</h1>
        </div>
        
        <nav className="flex-1 flex flex-col justify-start space-y-1">
          <button
  onClick={() => setView("bulletins")}
  className={`w-full flex items-center gap-3 px-2 py-3 transition relative text-left ${
    view === "bulletins" ? "text-white" : "text-gray-300 hover:text-white"
  }`}
>
  <Megaphone className="h-5 w-5" />
  <span className="text-base">Bulletins</span>
  {allBulletins.filter(b => !readBulletins.includes(b.id)).length > 0 && (
    <span className="ml-auto bg-yellow-400 text-red-800 text-xs rounded-full px-2 py-0.5">
      {allBulletins.filter(b => !readBulletins.includes(b.id)).length}
    </span>
  )}
</button>
          
          <button
  onClick={() => setView("inbox")}
  className={`w-full flex items-center gap-3 px-2 py-3 transition relative text-left ${
    view === "inbox" ? "text-white" : "text-gray-300 hover:text-white"
  }`}
>
  <Inbox className="h-5 w-5" />
  <span className="text-base">Inbox</span>
  {inbox.filter(msg => !readMessages.includes(msg.id) && msg.sender_id !== user.id).length > 0 && (
    <span className="ml-auto bg-yellow-400 text-red-800 text-xs rounded-full px-2 py-0.5">
      {inbox.filter(msg => !readMessages.includes(msg.id) && msg.sender_id !== user.id).length}
    </span>
  )}
</button>
          

<button
  onClick={() => setView("compose")}
  className={`w-full flex items-center gap-3 px-2 py-3 rounded transition text-left ${
    view === "compose" ? "text-white bg-red-700" : "text-gray-300 hover:text-white hover:bg-red-700"
  }`}
>
  <PlusCircle className="h-5 w-5" />
  <span className="text-lg">New Message</span>
</button>

<button
  onClick={() => setView("files")}
  className={`w-full flex items-center gap-3 px-2 py-3 rounded transition text-left ${
    view === "files" ? "text-white bg-red-700" : "text-gray-300 hover:text-white hover:bg-red-700"
  }`}
>
    <FileText className="h-5 w-5" />
  <span className="text-lg">Files</span>
</button>

<button
  onClick={() => { setView("account"); setDeleteConfirmText(""); }}
  className={`w-full flex items-center gap-3 px-2 py-3 rounded transition text-left ${
    view === "account" ? "text-white bg-red-700" : "text-gray-300 hover:text-white hover:bg-red-700"
  }`}
>
  <Edit className="h-5 w-5" />
  <span className="text-lg">My Account</span>
</button>

{(user.role === 'admin' || user.role === 'super_user' || user.roles?.includes('admin') || user.roles?.includes('super_user')) && (
  <div className="mt-4">
    <button
      onClick={() => setView("users")}
      className={`w-full text-white rounded px-3 py-3 flex items-center gap-3 hover:bg-red-700 transition relative ${
        view === "users" ? "bg-red-700" : ""
      }`}
    >
      <Users className="h-5 w-5" />
      <span className="text-base font-medium">Admin Panel</span>
      {(pendingUsers.length > 0 || passwordResetRequests.length > 0) && (
        <span className="ml-auto bg-red-600 text-white text-xs rounded-full px-2 py-0.5">
          {pendingUsers.length + passwordResetRequests.length}
        </span>
      )}
    </button>
  </div>
)}
</nav>
        
        <div className="mt-auto pt-6 border-t border-red-700">
  <div className="mb-4">
    <p className="text-xs text-red-200">
      {user.roles && user.roles.length > 0 
        ? user.roles.map(r => ROLE_LABELS[r]).join(', ')
        : ROLE_LABELS[user.role] || user.role}
    </p>
    <p className="text-sm font-medium text-white">{user.name}</p>
  </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-2 py-2 text-red-100 hover:text-white transition text-left"
          >
            <LogOut className="h-5 w-5" />
                        <span className="text-lg">Logout</span>
          </button>
          
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-4 lg:p-6 pb-20 lg:pb-6 overflow-auto">
        {view === "bulletins" && (
          <div className="space-y-4">
            <div className="space-y-3">
            {/* Search Bar */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search bulletins..."
                value={bulletinSearch}
                onChange={(e) => setBulletinSearch(e.target.value)}
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
              <svg className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {bulletinSearch && (
                <button
                  onClick={() => setBulletinSearch("")}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              )}
            </div>
  {/* Category tabs */}
  <div className="flex gap-2 flex-wrap">
    {/* Chiefs tab is always visible */}
    <button
      onClick={() => handleCategoryChange('west-wing')}
      className={`px-4 py-2 rounded ${
        selectedBulletinCategory === 'west-wing'
          ? 'bg-red-700 text-white'
          : 'bg-white text-gray-700'
      }`}
    >
      Chiefs
      {hasUnreadInCategory('west-wing') && (
        <span className="ml-2 inline-block h-2 w-2 bg-yellow-400 rounded-full"></span>
      )}
    </button>
    
    {visibleCategories.includes('training') && (
      <button
        onClick={() => handleCategoryChange('training')}
        className={`px-4 py-2 rounded ${
          selectedBulletinCategory === 'training'
            ? 'bg-red-700 text-white'
            : 'bg-white text-gray-700'
        }`}
      >
        Training
        {hasUnreadInCategory('training') && (
          <span className="ml-2 inline-block h-2 w-2 bg-yellow-400 rounded-full"></span>
        )}
      </button>
    )}
    
    {visibleCategories.includes('fire-prevention') && (
      <button
        onClick={() => handleCategoryChange('fire-prevention')}
        className={`px-4 py-2 rounded ${
          selectedBulletinCategory === 'fire-prevention'
            ? 'bg-red-700 text-white'
            : 'bg-white text-gray-700'
        }`}
      >
        Fire Prevention
        {hasUnreadInCategory('fire-prevention') && (
          <span className="ml-2 inline-block h-2 w-2 bg-yellow-400 rounded-full"></span>
        )}
      </button>
    )}
    
    {visibleCategories.includes('repair-division') && (
      <button
        onClick={() => handleCategoryChange('repair-division')}
        className={`px-4 py-2 rounded ${
          selectedBulletinCategory === 'repair-division'
            ? 'bg-red-700 text-white'
            : 'bg-white text-gray-700'
        }`}
      >
        Repair Division
        {hasUnreadInCategory('repair-division') && (
          <span className="ml-2 inline-block h-2 w-2 bg-yellow-400 rounded-full"></span>
        )}
      </button>
    )}
    
    {visibleCategories.includes('alarm-division') && (
      <button
        onClick={() => handleCategoryChange('alarm-division')}
        className={`px-4 py-2 rounded ${
          selectedBulletinCategory === 'alarm-division'
            ? 'bg-red-700 text-white'
            : 'bg-white text-gray-700'
        }`}
      >
        Alarm Division
        {hasUnreadInCategory('alarm-division') && (
          <span className="ml-2 inline-block h-2 w-2 bg-yellow-400 rounded-full"></span>
        )}
      </button>
    )}
    
    {visibleCategories.includes('commissioners') && (
      <button
        onClick={() => handleCategoryChange('commissioners')}
        className={`px-4 py-2 rounded ${
          selectedBulletinCategory === 'commissioners'
            ? 'bg-red-700 text-white'
            : 'bg-white text-gray-700'
        }`}
      >
        Commissioners
        {hasUnreadInCategory('commissioners') && (
          <span className="ml-2 inline-block h-2 w-2 bg-yellow-400 rounded-full"></span>
        )}
      </button>
    )}
  </div>

  {/* Post Bulletin button - full width below categories */}
  {bulletinPermissions.canPost && (
    <button
      onClick={() => {
        setBulletinCategory(selectedBulletinCategory);
        setShowBulletinForm(true);
      }}
      className="w-full bg-red-700 text-white px-4 py-3 rounded-lg font-semibold hover:bg-red-800 transition flex items-center justify-center gap-2"
    >
      <PlusCircle className="h-5 w-5" />
      Post Bulletin
    </button>
  )}
</div>

            {showBulletinForm && (
              <Card>
                <CardContent>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">New Bulletin</h3>
                    <button onClick={() => setShowBulletinForm(false)}>
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="space-y-3">
                    <select
  value={bulletinCategory}
  onChange={(e) => setBulletinCategory(e.target.value)}
  className="w-full p-2 border rounded"
>
  <option value="west-wing">Chiefs</option>
  <option value="training">Training</option>
  <option value="fire-prevention">Fire Prevention</option>
  <option value="repair-division">Repair Division</option>
  <option value="alarm-division">Alarm Division</option>
  <option value="commissioners">Commissioners</option>
</select>
                    <input
                      type="text"
                      placeholder="Title"
                      value={bulletinTitle}
                      onChange={(e) => setBulletinTitle(e.target.value)}
                      className="w-full p-2 border rounded"
                    />
                    <textarea
                      placeholder="Content"
                      value={bulletinBody}
                      onChange={(e) => setBulletinBody(e.target.value)}
                      rows={6}
                      className="w-full p-2 border rounded"
                    />
                    <div>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <Paperclip className="h-4 w-4" />
                        <span>Attach Files</span>
                        <input
                          type="file"
                          multiple
                          onChange={handleBulletinFileChange}
                          className="hidden"
                        />
                      </label>
                      {bulletinFiles.length > 0 && (
                        <div className="mt-2 space-y-1">
                          {bulletinFiles.map((file, i) => (
                            <div key={i} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                              <span className="text-sm">{file.name}</span>
                              <button onClick={() => removeBulletinFile(i)}>
                                <X className="h-4 w-4 text-red-600" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    {bulletinCategory !== 'commissioners' && (
                      <div>
                        <label className="block text-sm font-medium mb-1">Show on firehouse displays</label>
                        <select
                          value={displayMinutes}
                          onChange={(e) => setDisplayMinutes(Number(e.target.value))}
                          className="w-full p-2 border rounded"
                        >
                          <option value={0}>No (bulletin board only)</option>
                          <option value={60}>Yes, for 1 hour</option>
                          <option value={240}>Yes, for 4 hours</option>
                          <option value={720}>Yes, for 12 hours</option>
                          <option value={1440}>Yes, for 24 hours</option>
                          <option value={4320}>Yes, for 3 days</option>
                          <option value={10080}>Yes, for 1 week</option>
                        </select>
                        {displayMinutes > 0 && (
                          <label className="flex items-start gap-2 mt-2 text-sm">
                            <input
                              type="checkbox"
                              checked={displayCritical}
                              onChange={(e) => setDisplayCritical(e.target.checked)}
                              className="mt-1"
                            />
                            <span>
                              <span className="font-medium text-red-700">Critical</span>: pin on the right side of the
                              display (doesn't rotate) for the whole time
                            </span>
                          </label>
                        )}
                      </div>
                    )}
                    <Button onClick={handlePostBulletin} className="w-full">
                      Post
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="space-y-3">
              {bulletins.filter(b => {
                if (!bulletinSearch) return true;
                const query = bulletinSearch.toLowerCase();
                return (
                  b.title.toLowerCase().includes(query) ||
                  b.body.toLowerCase().includes(query) ||
                  b.author_name.toLowerCase().includes(query)
                );
              }).length === 0 ? (
                <Card>
                  <CardContent>
                    <p className="text-gray-500 text-center">No bulletins</p>
                  </CardContent>
                </Card>
              ) : (
                bulletins.filter(b => {
                  if (!bulletinSearch) return true;
                  const query = bulletinSearch.toLowerCase();
                  return (
                    b.title.toLowerCase().includes(query) ||
                    b.body.toLowerCase().includes(query) ||
                    b.author_name.toLowerCase().includes(query)
                  );
                }).map((b, index) => (
  <Card 
    key={b.id} 
    className={`cursor-pointer ${index % 2 === 0 ? 'bg-white' : 'bg-blue-50'} ${!readBulletins.includes(b.id) ? 'border-l-4 border-l-yellow-400' : ''}`}
    onClick={() => markBulletinAsRead(b.id)}
  >
    <CardContent>
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="text-lg font-semibold">{b.title}</h3>
                    <p className="text-sm text-gray-600">
            By {b.author_name} on {new Date(b.created_at).toLocaleDateString()}
          </p>
                    {isOnDisplay(b) && (
            <p className="text-xs mt-1 text-green-700 font-medium">
              On firehouse displays until{' '}
              {new Date(b.display_until).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}
              {b.display_critical ? ' (Critical)' : ''}
            </p>
          )}
        </div>
                <div className="flex items-center gap-3">
          {canEditDisplay(b) && (
            <button
              title={isOnDisplay(b) ? 'On firehouse displays: click to change' : 'Show on firehouse displays'}
              onClick={(e) => {
                e.stopPropagation();
                if (editingDisplayId === b.id) {
                  setEditingDisplayId(null);
                } else {
                  setEditingDisplayId(b.id);
                  setEditDisplayMinutes(240);
                  setEditDisplayCritical(isOnDisplay(b) && !!b.display_critical);
                }
              }}
            >
              <Tv className={`h-5 w-5 ${isOnDisplay(b) ? 'text-green-600' : 'text-gray-400 hover:text-gray-600'}`} />
            </button>
          )}
          {(bulletinPermissions.canDelete || user.role === 'admin' || b.author_id === user.id) && (
            <button 
              onClick={(e) => {
                e.stopPropagation();
                handleDeleteBulletin(b.id);
              }}
            >
              <Trash2 className="h-5 w-5 text-red-600" />
            </button>
          )}
        </div>
      </div>
            {editingDisplayId === b.id && (
        <div className="mb-3 p-3 border rounded bg-gray-50 space-y-2" onClick={(e) => e.stopPropagation()}>
          <label className="block text-sm font-medium">Show on firehouse displays for (counting from now)</label>
          <select
            value={editDisplayMinutes}
            onChange={(e) => setEditDisplayMinutes(Number(e.target.value))}
            className="w-full p-2 border rounded"
          >
            <option value={60}>1 hour</option>
            <option value={240}>4 hours</option>
            <option value={720}>12 hours</option>
            <option value={1440}>24 hours</option>
            <option value={4320}>3 days</option>
            <option value={10080}>1 week</option>
          </select>
          <label className="flex items-start gap-2 text-sm">
            <input
              type="checkbox"
              checked={editDisplayCritical}
              onChange={(e) => setEditDisplayCritical(e.target.checked)}
              className="mt-1"
            />
            <span>
              <span className="font-medium text-red-700">Critical</span>: pin on the right side of the display
              (doesn't rotate) for the whole time
            </span>
          </label>
          <div className="flex gap-2 flex-wrap">
            <Button onClick={() => saveDisplay(b.id, editDisplayMinutes)}>Save</Button>
            {isOnDisplay(b) && (
              <button
                onClick={() => saveDisplay(b.id, 0)}
                className="px-3 py-2 border border-red-300 text-red-700 rounded hover:bg-red-50"
              >
                Remove from displays
              </button>
            )}
            <button onClick={() => setEditingDisplayId(null)} className="px-3 py-2 border rounded hover:bg-gray-100">
              Cancel
            </button>
          </div>
        </div>
      )}
      <p className="whitespace-pre-wrap">{b.body}</p>
      {bulletinAttachments[b.id]?.length > 0 && (
        <div className="mt-3 border-t pt-3">
          <p className="text-sm font-semibold mb-2">Attachments:</p>
          <div className="space-y-3">
            {bulletinAttachments[b.id].map(att => (
              <div key={att.id}>
                {isImageFile(att.filename, att.mime_type) ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      {getFileIcon(att.filename)}
                      <span className="text-sm font-medium">{att.filename}</span>
                      
                      <button onClick={(e) => handleDownload(e, `/api/bulletins/${b.id}/attachments/${att.id}`, att.original_filename || att.filename)} className="ml-auto">
                        <Download className="h-6 w-6 text-blue-600 hover:text-blue-800" />
                      </button>
                    </div>
                    <img
                      src={att.resolvedUrl}
                      alt={att.original_filename || att.filename}
                      className="max-w-full h-auto rounded border cursor-pointer hover:opacity-90 transition"
                      style={{ maxHeight: '400px' }}
                      onClick={(e) => { e.stopPropagation(); setFullscreenImg(att.resolvedUrl); }}
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  </div>
                ) : isPDFFile(att.filename, att.mime_type) ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      {getFileIcon(att.filename)}
                      <span className="text-sm font-medium">{att.original_filename || att.filename}</span>
                      
                     <button onClick={(e) => handleDownload(e, att.resolvedUrl, att.original_filename || att.filename)} className="ml-auto">
                      <Download className="h-6 w-6 text-blue-600 hover:text-blue-800" />
                     </button>
                    </div>
                    <button
                      onClick={() => setFullscreenPdf(att.resolvedUrl)}
                      className="w-full flex items-center justify-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded hover:bg-red-100 transition font-medium"
                    >
                      <FileText className="h-5 w-5" />
                      View PDF Fullscreen
                    </button>
                  </div>
                ) : isVideoFile(att.filename, att.mime_type) ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      {getFileIcon(att.filename)}
                      <span className="text-sm font-medium">{att.original_filename || att.filename}</span>
                      <button onClick={(e) => handleDownload(e, att.resolvedUrl, att.original_filename || att.filename)} className="ml-auto">
                        <Download className="h-6 w-6 text-blue-600 hover:text-blue-800" />
                      </button>
                    </div>
                    <video
                      src={att.resolvedUrl}
                      controls
                      className="w-full rounded border"
                      style={{ maxHeight: '400px' }}
                    >
                      Your browser does not support video playback.
                    </video>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                   {getFileIcon(att.filename)}
                    <span className="text-sm text-gray-700">{att.original_filename || att.filename}</span>
                    <button onClick={(e) => handleDownload(e, `/api/bulletins/${b.id}/attachments/${att.id}`, att.original_filename || att.filename)} className="ml-auto">
                     <Download className="h-6 w-6 text-blue-600 hover:text-blue-800" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </CardContent>
  </Card>
))
              )}
            </div>
          </div>
        )}

        {view === "inbox" && (
          <div className="mx-auto px-4">
            <div className="mb-4 lg:mb-6 hidden lg:block">
  <h2 className="text-3xl font-bold text-gray-800">Messages</h2>
  <p className="text-gray-600 mt-1">View and respond to your conversations</p>
</div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-32 lg:mb-0" style={{ height: 'calc(100vh - 150px)' }}>
{/* Left Column - Conversation List */}
<div className="lg:col-span-1 h-full">
                <div className="bg-white rounded-lg shadow-md h-full flex flex-col">
                  <div className="p-4 border-b bg-gray-50">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Conversations</h3>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search messages..."
                        value={messageSearch}
                        onChange={(e) => setMessageSearch(e.target.value)}
                        className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      />
                      <svg className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      {messageSearch && (
                        <button
                          onClick={() => setMessageSearch("")}
                          className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto">
                    {inbox.length === 0 ? (
                      <div className="p-8 text-center">
                        <Inbox className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                        <p className="text-gray-500 text-sm">No messages yet</p>
                      </div>
                    ) : (
                      inbox.filter(msg => {
                        if (!messageSearch) return true;
                        const query = messageSearch.toLowerCase();
                        return (
                          msg.subject.toLowerCase().includes(query) ||
                          msg.sender_name.toLowerCase().includes(query) ||
                          (msg.participant_names && msg.participant_names.toLowerCase().includes(query))
                        );
                      }).map(msg => {
                        const isActive = selectedThread === msg.thread_id;
                        const unread = !readMessages.includes(msg.id) && msg.sender_id !== user.id;
                        
                        return (
                          <div
                            key={msg.id}
                            onClick={() => {
                              setSelectedThread(msg.thread_id);
                              fetchThreadMessages(msg.thread_id, true);
                              if (unread) markMessageAsRead(msg.id);
                            }}
                            className={`p-4 border-b cursor-pointer transition-colors ${
                              isActive 
                                ? 'bg-blue-50 border-l-4 border-l-blue-600' 
                                : 'hover:bg-gray-50'
                            } ${unread && !isActive ? 'bg-yellow-50' : ''}`}
                          >
                            <div className="flex justify-between items-start mb-2">
                              <h3 className={`font-semibold text-sm ${unread ? 'text-gray-900' : 'text-gray-700'}`}>
                                {msg.subject}
                              </h3>
                              {msg.message_count > 1 && (
                                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium">
                                  {msg.message_count}
                                </span>
                              )}
                            </div>
                            <p className={`text-sm ${unread ? 'text-gray-700 font-medium' : 'text-gray-600'}`}>
                              {msg.sender_id === user.id 
                                ? (msg.participant_names || 'Other participants')
                                : msg.sender_name}
                            </p>
                            <p className="text-xs text-gray-400 mt-1">
                              {new Date(msg.created_at).toLocaleDateString('en-US', { 
                                month: 'short', 
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              </div>

{/* Right Column - Conversation View */}
<div className="lg:col-span-2 h-full">
                <div className="bg-white rounded-lg shadow-md h-full flex flex-col">
                  {selectedThread ? (
                    <>
                      {/* Conversation Header */}
                      <div className="p-6 border-b bg-gray-50">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-1">
                              {threadMessages[selectedThread]?.[0]?.subject || 'Conversation'}
                            </h3>
                            <p className="text-sm text-gray-600">
                              {threadMessages[selectedThread]?.length || 0} messages
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              With: {[...new Set(threadMessages[selectedThread]?.map(m => m.sender_name))].filter(name => name !== user.name).join(', ')}
                            </p>
                          </div>
                          <button
                            onClick={() => {
                              const threadToDelete = inbox.find(m => m.thread_id === selectedThread);
                              if (threadToDelete) handleDeleteMessage(threadToDelete.id);
                            }}
                            className="text-red-600 hover:text-red-800 p-2 rounded-lg hover:bg-red-50 transition-colors"
                            title="Delete conversation"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </div>

                      {/* Messages Area */}
                      <div className="overflow-y-scroll p-6 space-y-4 bg-gray-50" style={{ height: '600px' }}>
                        {threadMessages[selectedThread]?.map((msg) => {
                          const isFromMe = msg.sender_id === user.id;
                          
                          return (
                            <div
                              key={msg.id}
                              className={`flex ${isFromMe ? 'justify-end' : 'justify-start'}`}
                            >
                              <div
                                className={`max-w-[75%] rounded-lg p-4 shadow-sm ${
                                  isFromMe
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white border border-gray-200'
                                }`}
                              >
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="text-xs font-semibold">
                                    {isFromMe ? 'You' : msg.sender_name}
                                  </span>
                                  <span className={`text-xs ${isFromMe ? 'text-blue-100' : 'text-gray-400'}`}>
                                    {new Date(msg.created_at).toLocaleTimeString([], {
                                      hour: '2-digit',
                                      minute: '2-digit'
                                    })}
                                  </span>
                                </div>
                                <p className="whitespace-pre-wrap text-base">{msg.body}</p>
                                
                                {/* Read Receipts - for messages YOU sent (exclude yourself) */}
                                {isFromMe && messageReadReceipts[msg.id] && messageReadReceipts[msg.id].filter(r => r.userId !== user.id).length > 0 && (
                                  <div className="mt-2 pt-2 border-t border-blue-500">
                                    <p className="text-xs opacity-80">
                                      Read by {messageReadReceipts[msg.id].filter(r => r.userId !== user.id).map(r => r.name).join(', ')}
                                    </p>
                                  </div>
                                )}
                                
                                {messageAttachments[msg.id]?.length > 0 && (
  <div className="mt-3 space-y-3 pt-3 border-t border-opacity-20" style={{borderColor: isFromMe ? 'white' : '#e5e7eb'}}>
    {messageAttachments[msg.id].map(att => (
      <div key={att.id}>
        {isImageFile(att.filename, att.mime_type) ? (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium">{att.filename}</span>
                <button onClick={(e) => handleDownload(e, att.resolvedUrl, att.original_filename || att.filename)} className={`ml-auto ${isFromMe ? 'text-blue-100 hover:text-white' : 'text-blue-600 hover:text-blue-800'}`}>
                 <Download className="h-4 w-4" />
                </button>
            </div>
            <img
              src={att.resolvedUrl}
              alt={att.original_filename || att.filename}
              className="max-w-full h-auto rounded border"
              style={{ maxHeight: '300px' }}
              onClick={(e) => { e.stopPropagation(); setFullscreenImg(att.resolvedUrl); }}
            />
          </div>
        ) : isPDFFile(att.filename, att.mime_type) ? (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium">{att.filename}</span>
                <button onClick={(e) => handleDownload(e, att.resolvedUrl, att.original_filename || att.filename)} className={`ml-auto ${isFromMe ? 'text-blue-100 hover:text-white' : 'text-blue-600 hover:text-blue-800'}`}>
                  <Download className="h-4 w-4" />
                </button>
            </div>
            <button
              onClick={() => setFullscreenPdf(att.resolvedUrl)}
              className={`w-full flex items-center justify-center gap-2 px-3 py-2 rounded text-xs font-medium transition ${isFromMe ? 'bg-blue-500 text-white hover:bg-blue-400' : 'bg-red-50 border border-red-200 text-red-700 hover:bg-red-100'}`}
            >
              <FileText className="h-4 w-4" />
              View PDF Fullscreen
            </button>
          </div>
        ) : (
            <button onClick={(e) => handleDownload(e, att.resolvedUrl, att.original_filename || att.filename)} className={`flex items-center gap-2 text-xs ${isFromMe ? 'text-blue-100 hover:text-white' : 'text-blue-600 hover:text-blue-800'}`}>
             <Download className="h-3 w-3" />
             {att.original_filename || att.filename}
            </button>
        )}
      </div>
    ))}
  </div>
)}
                              </div>
                              
                              {/* Read receipts removed - only shown inside bubble */}
                            </div>
                          );
                        })}
                        <div ref={messagesEndRef} />
                      </div>

                      {/* Reply Area */}
                      <div className="p-6 border-t bg-white mb-32 lg:mb-0">
                        <div className="space-y-3">
                          <textarea
                            value={quickReply}
                            onChange={(e) => setQuickReply(e.target.value)}
                            placeholder="Type your reply..."
                            rows={3}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleQuickReply();
                              }
                            }}
                          />
                          
                          {quickReplyFiles.length > 0 && (
                            <div className="flex gap-2 flex-wrap">
                              {quickReplyFiles.map((file, i) => (
                                <div key={i} className="bg-gray-100 px-3 py-1.5 rounded-lg text-xs flex items-center gap-2 border border-gray-200">
                                  <Paperclip className="h-3 w-3 text-gray-500" />
                                  <span className="text-gray-700">{file.name}</span>
                                  <button 
                                    onClick={() => setQuickReplyFiles(prev => prev.filter((_, idx) => idx !== i))}
                                    className="hover:bg-gray-200 rounded p-0.5"
                                  >
                                    <X className="h-3 w-3 text-gray-600" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}

                          <div className="flex justify-between items-center">
                            <label className="flex items-center gap-2 px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                              <Paperclip className="h-4 w-4 text-gray-600" />
                              <span className="text-sm font-medium text-gray-700">Attach Files</span>
                              <input
                                type="file"
                                multiple
                                onChange={(e) => setQuickReplyFiles(Array.from(e.target.files))}
                                className="hidden"
                              />
                            </label>
                            <button
                              onClick={handleQuickReply}
                              disabled={!quickReply.trim()}
                              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-semibold shadow-md hover:shadow-lg transition-all"
                            >
                              <Send className="h-4 w-4" />
                              Send Reply
                            </button>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="flex-1 flex items-center justify-center text-gray-400">
                      <div className="text-center">
                        <Inbox className="h-20 w-20 mx-auto mb-4 opacity-30" />
                        <p className="text-lg font-medium text-gray-500">Select a conversation</p>
                        <p className="text-sm text-gray-400 mt-1">Choose a message from the list to view and reply</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

{view === "compose" && (
  <div className="mx-auto px-4">
    <div className="mb-6">
      <h2 className="text-3xl font-bold text-gray-800">New Message</h2>
      <p className="text-gray-600 mt-1">Compose and send a message to your colleagues</p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-32 lg:pb-6">
      {/* Left Column - Recipients */}
      <div className="lg:col-span-1 h-full">
        <div className="bg-white rounded-lg shadow-md p-6 h-full flex flex-col overflow-hidden">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recipients</h3>
          
          {/* Search Box */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Users
            </label>
            <input
              type="text"
              placeholder="Start typing to search..."
              value={messageRecipientSearch}
              onChange={(e) => setMessageRecipientSearch(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          {/* Search Results */}
          {messageRecipientSearch && (
            <div className="mb-4">
              <div className="border border-gray-200 rounded-lg max-h-64 overflow-y-auto bg-gray-50">
                {users
                  .filter(u => {
                    const query = messageRecipientSearch.toLowerCase();
                    return (
                                            u.name.toLowerCase().includes(query) ||
                      u.username.toLowerCase().includes(query) ||
                      roleText(u).toLowerCase().includes(query)
                    );
                  })
                  .map(u => (
                    <label 
                      key={u.id} 
                      className="flex items-center gap-3 px-4 py-3 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={messageTo.includes(u.id)}
                        onChange={() => toggleRecipient(u.id)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm">
                        <span className="font-medium text-gray-700">{u.name}</span>
                        {roleText(u) && <span className="ml-2 text-xs text-gray-400">{roleText(u)}</span>}
                      </span>
                    </label>
                  ))}
                {users.filter(u => {
                  const query = messageRecipientSearch.toLowerCase();
                  return u.name.toLowerCase().includes(query) || u.username.toLowerCase().includes(query) || roleText(u).toLowerCase().includes(query);
                }).length === 0 && (
                  <div className="px-4 py-8 text-center text-gray-500 text-sm">
                    No users found
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Selected Recipients */}
          {messageTo.length > 0 && (
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-gray-700">
                  Selected ({messageTo.length})
                </span>
                <button
                  onClick={clearAllRecipients}
                  className="text-xs text-red-600 hover:text-red-800 font-medium"
                >
                  Clear All
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {messageTo.map(userId => {
                  const selectedUser = users.find(u => u.id === userId);
                  return selectedUser ? (
                    <span 
                      key={userId} 
                      className="inline-flex items-center gap-2 bg-white text-gray-700 px-3 py-1.5 rounded-full text-sm border border-gray-200 shadow-sm"
                    >
                      <span>
                        {selectedUser.name}
                        {roleText(selectedUser) && <span className="ml-1.5 text-xs text-gray-400">{roleText(selectedUser)}</span>}
                      </span>
                      <button 
                        onClick={() => toggleRecipient(userId)}
                        className="hover:bg-gray-100 rounded-full p-0.5 transition-colors"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </span>
                  ) : null;
                })}
              </div>
            </div>
          )}

          {messageTo.length === 0 && !messageRecipientSearch && (
            <div className="text-center py-8 text-gray-400">
              <Users className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Search to add recipients</p>
            </div>
          )}
        </div>
      </div>

      {/* Right Column - Message Composition */}
      <div className="lg:col-span-2 h-full">
        <div className="bg-white rounded-lg shadow-md p-6 h-full flex flex-col">
          <div className="flex-1 space-y-6 overflow-y-auto">
            {/* Subject */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subject
              </label>
              <input
                type="text"
                placeholder="Enter message subject..."
                value={messageSubject}
                onChange={(e) => setMessageSubject(e.target.value)}
                className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Message Body */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message
              </label>
              <textarea
                value={messageBody}
                onChange={(e) => setMessageBody(e.target.value)}
                placeholder="Type your message here..."
                rows={12}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Attachments */}
            <div>
              <label className="flex items-center gap-2 px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors w-fit">
                <Paperclip className="h-5 w-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Attach Files</span>
                <input
                  type="file"
                  multiple
                  onChange={handleMessageFileChange}
                  className="hidden"
                />
              </label>
              
              {messageFiles.length > 0 && (
                <div className="mt-3 space-y-2">
                  {messageFiles.map((file, i) => (
                    <div key={i} className="flex items-center justify-between bg-gray-50 px-4 py-2 rounded-lg border border-gray-200">
                      <div className="flex items-center gap-2">
                        <Paperclip className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-700">{file.name}</span>
                        <span className="text-xs text-gray-500">({formatFileSize(file.size)})</span>
                      </div>
                      <button 
                        onClick={() => removeMessageFile(i)}
                        className="text-red-600 hover:text-red-800 p-1"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Send Button */}
            <div className="flex justify-end pt-4 border-t mb-64 lg:mb-0">
              <button
                onClick={handleSendMessage}
                disabled={!messageSubject.trim() || !messageBody.trim() || messageTo.length === 0}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-semibold shadow-md hover:shadow-lg transition-all"
              >
                <Send className="h-5 w-5" />
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)}

        {view === "account" && (
          <div className="space-y-6 max-w-xl">
            <h2 className="text-2xl font-bold">My Account</h2>
            <div className="bg-white rounded border p-4">
              <p className="font-medium">{user.name}</p>
              <p className="text-sm text-gray-500">{user.email}</p>
              <p className="text-sm text-gray-500">{roleText(user)}</p>
            </div>

            <div className="border-2 border-red-300 bg-red-50 rounded p-4 space-y-3">
              <h3 className="text-lg font-semibold text-red-800">Delete my account</h3>
              <p className="text-sm text-gray-700">
                This permanently removes your name, email, username, password and role assignments, and signs you out
                everywhere. It cannot be undone. Bulletins and messages you already posted stay for the department's
                records and appear as "Deleted user".
              </p>
              <label className="block text-sm font-medium text-gray-700">
                Type DELETE to enable the button
              </label>
              <input
                type="text"
                value={deleteConfirmText}
                onChange={(e) => setDeleteConfirmText(e.target.value)}
                className="w-full p-2 border rounded"
                autoComplete="off"
              />
              <button
                onClick={handleDeleteAccount}
                disabled={deleteConfirmText !== 'DELETE'}
                className="px-4 py-2 rounded bg-red-700 text-white font-medium disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Delete my account
              </button>
            </div>
          </div>
        )}

        {view === "sent" && (
          <div className="space-y-3">
            <h2 className="text-2xl font-bold">Sent Messages</h2>
            {sent.length === 0 ? (
              <Card>
                <CardContent>
                  <p className="text-gray-500 text-center">No sent messages</p>
                </CardContent>
              </Card>
            ) : (
              sent.map(msg => (
                <Card key={msg.id}>
                  <CardContent>
                    <h3 className="text-lg font-semibold">{msg.subject}</h3>
                    <p className="text-sm text-gray-600 mb-2">
                      Sent on {new Date(msg.created_at).toLocaleDateString()}
                    </p>
                    <p className="whitespace-pre-wrap">{msg.body}</p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        )}
        {view === "users" && (user.role === 'admin' || user.role === 'super_user' || user.roles?.includes('admin') || user.roles?.includes('super_user')) && (
          <div className="mx-auto px-4">
            <div className="mb-6 flex justify-between items-start">
  <div>
    <h2 className="text-3xl font-bold text-gray-800">Admin Panel</h2>
    <p className="text-gray-600 mt-1">Users, apron displays, approvals, and backups</p>
  </div>
<button
  onClick={handleLogout}
  className="bg-gray-600 text-white px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2 hover:bg-gray-700"
>
  <LogOut className="h-4 w-4" />
  <span className="hidden sm:inline">Log Out</span>
</button>
</div>

            {/* Admin tabs */}
            <div className="mb-6 border-b border-gray-300 flex flex-wrap gap-1">
              {[
                ['users', 'User Management'],
                ['apron', 'Apron Panel'],
                ['authorization', 'Authorization'],
                ['backups', 'Backup & Restore']
              ].map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setAdminTab(key)}
                  className={`px-4 py-2 -mb-px font-semibold border-b-2 transition flex items-center gap-2 ${
                    adminTab === key
                      ? 'border-red-700 text-red-800'
                      : 'border-transparent text-gray-600 hover:text-gray-800'
                  }`}
                >
                  {label}
                  {key === 'authorization' && (pendingUsers.length + passwordResetRequests.length) > 0 && (
                    <span className="bg-red-600 text-white text-xs font-bold rounded-full px-2 py-0.5">
                      {pendingUsers.length + passwordResetRequests.length}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {adminTab === 'apron' && <DisplayKeys />}
            {adminTab === 'backups' && <BackupPanel />}
            {adminTab === 'backups' && <StoragePanel />}

            {adminTab === 'authorization' && pendingUsers.length === 0 && passwordResetRequests.length === 0 && (
              <div className="bg-white border rounded-lg shadow-sm p-6 text-gray-600">
                Nothing is waiting for approval right now.
              </div>
            )}

            {/* Pending Approvals Banner */}
            {adminTab === 'authorization' && pendingUsers.length > 0 && (
              <div className="mb-6 bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg shadow-sm">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <UserPlus className="h-5 w-5 text-yellow-700" />
                      <h3 className="text-lg font-semibold text-yellow-800">
                        Pending User Approvals ({pendingUsers.length})
                      </h3>
                    </div>
                    <p className="text-sm text-yellow-700 mb-4">
                      Review and approve new user registrations
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {pendingUsers.map(u => (
                        <div key={u.id} className="bg-white p-4 rounded-lg border border-yellow-200 shadow-sm">
                          <p className="font-semibold text-gray-800">{u.name}</p>
                          <p className="text-sm text-gray-600">{u.username}</p>
                          <p className="text-xs text-gray-500 mt-1">{u.email}</p>
                          <div className="flex gap-2 mt-3">
                            <button
                              onClick={() => setApprovingUser(u)}
                              className="flex-1 bg-green-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-green-700 flex items-center justify-center gap-1 transition"
                            >
                              <CheckCircle className="h-4 w-4" />
                              Approve
                            </button>
                            <button
                              onClick={() => handleRejectUser(u.id)}
                              className="flex-1 bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-red-700 flex items-center justify-center gap-1 transition"
                            >
                              <XCircle className="h-4 w-4" />
                              Reject
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

{/* Password Reset Requests Banner */}
            {adminTab === 'authorization' && passwordResetRequests.length > 0 && (
              <div className="mb-6 bg-blue-50 border-l-4 border-blue-400 p-6 rounded-lg shadow-sm">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="h-5 w-5 text-blue-700" />
                      <h3 className="text-lg font-semibold text-blue-800">
                        Password Reset Requests ({passwordResetRequests.length})
                      </h3>
                    </div>
                    <p className="text-sm text-blue-700 mb-4">
                      Users requesting password resets
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {passwordResetRequests.map(req => (
                        <div key={req.id} className="bg-white p-4 rounded-lg border border-blue-200 shadow-sm">
                          <p className="font-semibold text-gray-800">{req.name}</p>
                          <p className="text-sm text-gray-600">{req.username}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(req.created_at).toLocaleString()}
                          </p>
                          <div className="flex gap-2 mt-3">
                            <button
                              onClick={() => handleResolveResetRequest(req.id, req.user_id)}
                              className="flex-1 bg-green-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-green-700 flex items-center justify-center gap-1 transition"
                            >
                              <CheckCircle className="h-4 w-4" />
                              Reset
                            </button>
                            <button
                              onClick={() => handleDismissResetRequest(req.id)}
                              className="flex-1 bg-gray-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-700 flex items-center justify-center gap-1 transition"
                            >
                              <XCircle className="h-4 w-4" />
                              Dismiss
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
			
            <div className={adminTab === 'users' ? "grid grid-cols-1 lg:grid-cols-3 gap-6" : "hidden"} style={{ height: 'calc(100vh - 330px)' }}>
              {/* Left Column - User List */}
              <div className="lg:col-span-1 h-full">
                <div className="bg-white rounded-lg shadow-md p-6 h-full flex flex-col">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">Users</h3>
                    <button
                      onClick={() => setShowCreateUserForm(true)}
                      className="bg-red-700 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-800 transition flex items-center gap-2"
                    >
                      <PlusCircle className="h-4 w-4" />
                      New
                    </button>
                  </div>

                  {/* Search */}
                  <div className="mb-4">
                    <input
                      type="text"
                      placeholder="Search users..."
                      value={userSearchQuery}
                      onChange={(e) => setUserSearchQuery(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  {/* User List */}
                  <div className="flex-1 overflow-y-auto space-y-2 min-h-0">
                    {users
                      .filter(u => {
                        if (!userSearchQuery) return true;
                        const query = userSearchQuery.toLowerCase();
                        return (
                          u.name.toLowerCase().includes(query) ||
                          u.username.toLowerCase().includes(query) ||
                          u.email.toLowerCase().includes(query)
                        );
                      })
                      .map(u => (
                        <div
                          key={u.id}
                          onClick={() => setEditingUser({...u, roles: u.roles || [u.role]})}
                          className={`p-4 rounded-lg border cursor-pointer transition ${
                            editingUser?.id === u.id
                              ? 'bg-blue-50 border-blue-300'
                              : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                          }`}
                        >
                          <p className="font-semibold text-gray-800">{u.name}</p>
                          <p className="text-sm text-gray-600">{u.username}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {u.roles && u.roles.length > 0 
                              ? u.roles.map(r => ROLE_LABELS[r]).join(', ')
                              : ROLE_LABELS[u.role] || u.role}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>
              </div>

              {/* Right Column - User Details */}
              <div className="lg:col-span-2 h-full">
                <div className="bg-white rounded-lg shadow-md p-6 h-full flex flex-col overflow-hidden">
                  {editingUser ? (
                    <>
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="text-2xl font-bold text-gray-800">Edit User</h3>
                        <button
                          onClick={() => setEditingUser(null)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <X className="h-6 w-6" />
                        </button>
                      </div>

                      <div className="flex-1 overflow-y-auto space-y-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address
                          </label>
                          <input
                            type="email"
                            value={editingUser.email}
                            onChange={(e) => setEditingUser({...editingUser, email: e.target.value})}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name
                          </label>
                          <input
                            type="text"
                            value={editingUser.name}
                            onChange={(e) => setEditingUser({...editingUser, name: e.target.value})}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Username
                          </label>
                          <input
                            type="text"
                            value={editingUser.username}
                            onChange={(e) => setEditingUser({...editingUser, username: e.target.value})}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-3">
                            Role
                          </label>
                          <div className="grid grid-cols-2 gap-3">
                            {Object.entries(ROLE_LABELS).map(([role, label]) => (
                              <label
                                key={role}
                                className={`flex items-center gap-3 p-3 border-2 rounded-lg cursor-pointer transition ${
                                  (editingUser.roles?.[0] || editingUser.role) === role
                                    ? 'border-blue-500 bg-blue-50'
                                    : 'border-gray-200 hover:border-gray-300'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name="editUserRole"
                                  checked={(editingUser.roles?.[0] || editingUser.role) === role}
                                  onChange={() => setEditingUser({...editingUser, role: role, roles: [role]})}
                                  className="w-4 h-4 text-blue-600"
                                />
                                <span className="text-sm font-medium text-gray-700">{label}</span>
                              </label>
                            ))}
                          </div>
                        </div>

                        <div className="flex gap-3 pt-6 border-t">
                          <button
                            onClick={async () => {
  if (!editingUser || isSaving) return;
  setIsSaving(true);

  try {
const res = await fetch(`/api/admin/users/${editingUser.id}`, {
                                  method: 'PUT',
                                  headers: { 'Content-Type': 'application/json' },
                                  body: JSON.stringify({
                                    email: editingUser.email,
                                    name: editingUser.name,
                                    username: editingUser.username,
                                    roles: editingUser.roles,
                                    requestingUserId: user.id
                                  })
                                });
                               const data = await res.json();

if (data.success) {
  window.location.reload();  // Refresh the page
} else if (data.error) {
  alert(data.error);
}
                              } catch (err) {
                console.error('Error updating user:', err);
                alert('Failed to update user');
              } finally {
                setIsSaving(false);
              }
            }}
                            className={`flex-1 px-6 py-3 rounded-lg font-semibold transition ${isSaving ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'} text-white`}
disabled={isSaving}
>
  {isSaving ? 'Saving...' : 'Save Changes'}
                          </button>
                          <button
                            onClick={() => setResetPasswordUserId(editingUser.id)}
                            className="bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-700 transition"
                          >
                            Reset Password
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Are you sure you want to delete ${editingUser.name}? This action cannot be undone.`)) {
                                const userId = editingUser.id;
                                setEditingUser(null);
                                handleDeleteUser(userId);
                              }
                            }}
                            className="bg-red-600 text-white px-4 py-3 rounded-lg hover:bg-red-700 transition"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center justify-center h-96">
                      <div className="text-center text-gray-400">
                        <Users className="h-20 w-20 mx-auto mb-4 opacity-30" />
                        <p className="text-lg font-medium text-gray-500">Select a user to edit</p>
                        <p className="text-sm text-gray-400 mt-1">Choose a user from the list to view and modify their details</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        
      
	  )}
        
        {view === "files" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center mb-4 gap-3">
              <h2 className="text-3xl font-bold text-gray-800">File Library</h2>
              <div className="flex items-center gap-2 flex-1 max-w-sm">
                <input
                  type="text"
                  placeholder="Search files..."
                  value={fileSearch}
                  onChange={(e) => setFileSearch(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                />
                {fileSearch && (
                  <button onClick={() => setFileSearch("")} className="text-gray-400 hover:text-gray-600">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              {(user.role === 'admin' || user.role === 'super_user' || user.roles?.includes('admin') || user.roles?.includes('super_user')) && (
                <button
                  onClick={() => setShowUploadForm(true)}
                  className="bg-red-700 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-800 transition flex items-center gap-2 flex-shrink-0"
                >
                  <PlusCircle className="h-5 w-5" />
                  Upload File
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setFileCategory('all')}
                className={`px-4 py-2 rounded ${
                  fileCategory === 'all' ? 'bg-red-700 text-white' : 'bg-white text-gray-700'
                }`}
              >
                All Files
              </button>
              <button
                onClick={() => setFileCategory('general')}
                className={`px-4 py-2 rounded ${
                  fileCategory === 'general' ? 'bg-red-700 text-white' : 'bg-white text-gray-700'
                }`}
              >
                General
              </button>
              <button
                onClick={() => setFileCategory('training')}
                className={`px-4 py-2 rounded ${
                  fileCategory === 'training' ? 'bg-red-700 text-white' : 'bg-white text-gray-700'
                }`}
              >
                Training
              </button>
              <button
                onClick={() => setFileCategory('sops')}
                className={`px-4 py-2 rounded ${
                  fileCategory === 'sops' ? 'bg-red-700 text-white' : 'bg-white text-gray-700'
                }`}
              >
                SOPs
              </button>
              <button
                onClick={() => setFileCategory('forms')}
                className={`px-4 py-2 rounded ${
                  fileCategory === 'forms' ? 'bg-red-700 text-white' : 'bg-white text-gray-700'
                }`}
              >
                Forms
              </button>
            </div>

            {/* Upload Form Modal */}
            {showUploadForm && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                <Card className="w-full max-w-md bg-white">
                  <CardContent className="bg-white">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold">Upload File</h3>
                      <button onClick={() => {
                        setShowUploadForm(false);
                        setUploadTitle("");
                        setUploadDescription("");
                        setUploadFile(null);
                      }}>
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <div className="space-y-3">
                      <input
                        type="text"
                        placeholder="File Title"
                        value={uploadTitle}
                        onChange={(e) => setUploadTitle(e.target.value)}
                        className="w-full p-2 border rounded"
                      />
                      <textarea
                        placeholder="Description (optional)"
                        value={uploadDescription}
                        onChange={(e) => setUploadDescription(e.target.value)}
                        rows={3}
                        className="w-full p-2 border rounded"
                      />
                      <select
                        value={uploadCategory}
                        onChange={(e) => setUploadCategory(e.target.value)}
                        className="w-full p-2 border rounded"
                      >
                        <option value="general">General</option>
                        <option value="training">Training</option>
                        <option value="sops">SOPs</option>
                        <option value="forms">Forms</option>
                      </select>
                      <div>
                        <label className="block text-sm font-medium mb-2">Select File</label>
                        <input
                          type="file"
                          onChange={(e) => setUploadFile(e.target.files[0])}
                          className="w-full p-2 border rounded"
                        />
                        {uploadFile && (
                          <p className="text-sm text-gray-600 mt-2">
                            {uploadFile.name} ({formatFileSize(uploadFile.size)})
                          </p>
                        )}
                      </div>
                      <Button onClick={handleUploadFile} className="w-full">
                        Upload
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Files List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {files.filter(file => {
                if (!fileSearch.trim()) return true;
                const q = fileSearch.toLowerCase();
                return (
                  file.title?.toLowerCase().includes(q) ||
                  file.description?.toLowerCase().includes(q) ||
                  file.original_filename?.toLowerCase().includes(q) ||
                  file.category?.toLowerCase().includes(q)
                );
              }).length === 0 ? (
                <Card className="col-span-full">
                  <CardContent>
                    <p className="text-gray-500 text-center">{fileSearch ? `No files matching "${fileSearch}"` : 'No files'}</p>
                  </CardContent>
                </Card>
              ) : (
                files.filter(file => {
                  if (!fileSearch.trim()) return true;
                  const q = fileSearch.toLowerCase();
                  return (
                    file.title?.toLowerCase().includes(q) ||
                    file.description?.toLowerCase().includes(q) ||
                    file.original_filename?.toLowerCase().includes(q) ||
                    file.category?.toLowerCase().includes(q)
                  );
                }).map(file => (
                  <Card key={file.id} className="hover:shadow-lg transition">
                    <CardContent>
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {isImageFile(file.original_filename) ? (
                            <img
                              src={`/api/files/${file.id}/download`}
                              alt={file.title}
                              className="w-16 h-16 object-cover rounded border cursor-pointer hover:opacity-80 transition"
                              onClick={() => setFullscreenImg(`/api/files/${file.id}/download`)}
                            />
                          ) : isVideoFile(file.original_filename, file.mime_type) ? (
                            <video
                              src={`/api/files/${file.id}/download`}
                              controls
                              className="w-full rounded border mt-2"
                              style={{ maxHeight: '300px' }}
                            >
                              Your browser does not support video playback.
                            </video>
                          ) : isPDFFile(file.original_filename, file.mime_type) ? (
                            <button onClick={() => setFullscreenPdf(`/api/files/${file.id}/download`)}>
                              <FileText className="h-8 w-8 text-red-500 hover:text-red-700 transition" />
                            </button>
                          ) : (
                            <span className="text-3xl">{getFileIcon(file.original_filename)}</span>
                          )}
                          <div>
                            <h3 className="font-semibold text-gray-900">{file.title}</h3>
                            <p className="text-xs text-gray-500">{file.original_filename}</p>
                          </div>
                        </div>
                        {(user.role === 'admin' || user.role === 'super_user' || file.uploaded_by === user.id) && (
                          <button
                            onClick={() => handleDeleteFile(file.id)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                      {file.description && (
                        <p className="text-sm text-gray-600 mb-2">{file.description}</p>
                      )}

                      {isPDFFile(file.original_filename, file.mime_type) && (
                        <div className="mb-3">
                          <button
                            onClick={() => setFullscreenPdf(`/api/files/${file.id}/download`)}
                            className="w-full flex items-center justify-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded hover:bg-red-100 transition font-medium"
                          >
                            <FileText className="h-5 w-5" />
                            View PDF Fullscreen
                          </button>
                        </div>
                      )}
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                        <span>{formatFileSize(file.file_size)}</span>
                        <span className="px-2 py-1 bg-gray-100 rounded">{file.category}</span>
                      </div>
                      <div className="text-xs text-gray-400 mb-3">
                        Uploaded by {file.uploaded_by_name} on {new Date(file.created_at).toLocaleDateString()}
                      </div>
                      <a
                        href={`/api/files/${file.id}/download`}
                        download
                        className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white px-3 py-2 rounded hover:bg-blue-700 transition"
                      >
                        <Download className="h-4 w-4" />
                        Download
                      </a>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
)}
      
	  {/* Mobile Bottom Navigation */}
<div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
  <div className="grid grid-cols-4 h-16">
    {/* Bulletins */}
    <button
      onClick={() => setView("bulletins")}
      className={`flex flex-col items-center justify-center gap-1 ${
        view === "bulletins" ? "text-red-700 bg-red-50" : "text-gray-600"
      }`}
    >
      <div className="relative">
        <Megaphone className="h-5 w-5" />
        {allBulletins.filter(b => !readBulletins.includes(b.id)).length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
            {allBulletins.filter(b => !readBulletins.includes(b.id)).length}
          </span>
        )}
      </div>
      <span className="text-[10px] font-medium">Bulletins</span>
    </button>

    {/* Inbox */}
    <button
      onClick={() => setView("inbox")}
      className={`flex flex-col items-center justify-center gap-1 ${
        view === "inbox" ? "text-red-700 bg-red-50" : "text-gray-600"
      }`}
    >
      <div className="relative">
        <Inbox className="h-5 w-5" />
        {inbox.filter(msg => !readMessages.includes(msg.id) && msg.sender_id !== user.id).length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
            {inbox.filter(msg => !readMessages.includes(msg.id) && msg.sender_id !== user.id).length}
          </span>
        )}
      </div>
      <span className="text-[10px] font-medium">Inbox</span>
    </button>

    {/* New Message */}
    <button
      onClick={() => setView("compose")}
      className={`flex flex-col items-center justify-center gap-1 ${
        view === "compose" ? "text-red-700 bg-red-50" : "text-gray-600"
      }`}
    >
      <PlusCircle className="h-5 w-5" />
      <span className="text-[10px] font-medium">New</span>
    </button>
	
{/* Admin Panel or Logout */}
    {(user.role === 'admin' || user.role === 'super_user' || user.roles?.includes('admin') || user.roles?.includes('super_user')) ? (
      <button
        onClick={() => setView("users")}
        className={`flex flex-col items-center justify-center gap-1 ${
          view === "users" ? "text-red-700 bg-red-50" : "text-gray-600"
        }`}
      >
        <div className="relative">
          <Users className="h-5 w-5" />
          {(pendingUsers.length > 0 || passwordResetRequests.length > 0) && (
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
              {pendingUsers.length + passwordResetRequests.length}
            </span>
          )}
        </div>
        <span className="text-[10px] font-medium">Admin</span>
      </button>
    ) : (
      <button
        onClick={handleLogout}
        className="flex flex-col items-center justify-center gap-1 text-gray-600"
      >
        <LogOut className="h-5 w-5" />
        <span className="text-[10px] font-medium">Logout</span>
      </button>
    )}
  </div>
</div>
{/* Modals */}
    {approvingUser && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <Card className="w-full max-w-md bg-white">
          <CardContent className="bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Approve User</h3>
              <button onClick={() => setApprovingUser(null)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mb-4">
              Approve <strong>{approvingUser.name}</strong> and assign a role:
            </p>
            <select
              value={assignedRole}
              onChange={(e) => setAssignedRole(e.target.value)}
              className="w-full p-2 border rounded mb-4"
            >
              {Object.entries(ROLE_LABELS).map(([role, label]) => (
                <option key={role} value={role}>{label}</option>
              ))}
            </select>
            <div className="flex gap-2">
              <Button onClick={handleApproveUser} className="flex-1">
                Approve
              </Button>
              <Button variant="secondary" onClick={() => setApprovingUser(null)} className="flex-1">
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )}

    {showCreateUserForm && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <Card className="w-full max-w-md bg-white max-h-[90vh] overflow-y-auto">
          <CardContent className="bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Create New User</h3>
              <button onClick={() => setShowCreateUserForm(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-3">
              <input
                type="email"
                placeholder="Email"
                value={newUserEmail}
                onChange={(e) => setNewUserEmail(e.target.value)}
                className="w-full p-2 border rounded"
              />
              <input
                type="text"
                placeholder="Full Name"
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
                className="w-full p-2 border rounded"
              />
              <input
                type="text"
                placeholder="Username"
                value={newUserUsername}
                onChange={(e) => setNewUserUsername(e.target.value)}
                className="w-full p-2 border rounded"
              />
              <input
                type="password"
                placeholder="Password"
                value={newUserPassword}
                onChange={(e) => setNewUserPassword(e.target.value)}
                className="w-full p-2 border rounded"
              />
              <div>
                <p className="text-sm font-medium mb-2">Role:</p>
                <div className="space-y-2">
                  {Object.entries(ROLE_LABELS).map(([role, label]) => (
                    <label key={role} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
                      <input
                        type="radio"
                        name="newUserRole"
                        checked={newUserRoles[0] === role}
                        onChange={() => setNewUserRoles([role])}
                        className="w-4 h-4"
                      />
                      <span className="text-sm">{label}</span>
                    </label>
                  ))}
                </div>
              </div>
              <Button 
                onClick={async () => {
                  if (!newUserEmail.trim() || !newUserName.trim() || !newUserUsername.trim() || !newUserPassword.trim()) {
                    alert('Please fill in all fields');
                    return;
                  }

                  try {
                    const res = await fetch('/api/admin/users', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                        email: newUserEmail,
                        name: newUserName,
                        username: newUserUsername,
                        password: newUserPassword,
                        roles: newUserRoles,
                        requestingUserId: user.id
                      })
                    });
                    const data = await res.json();
                    
                    if (data.success) {
                      setNewUserEmail("");
                      setNewUserName("");
                      setNewUserUsername("");
                      setNewUserPassword("");
                      setNewUserRoles(["firefighter"]);
                      setShowCreateUserForm(false);
                      fetchUsers();
                      alert('User created successfully');
                    } else if (data.error) {
                      alert(data.error);
                    }
                  } catch (err) {
                    console.error('Error creating user:', err);
                    alert('Failed to create user');
                  }
                }}
                className="w-full"
              >
                Create User
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )}

    {resetPasswordUserId && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <Card className="w-full max-w-md bg-white">
          <CardContent className="bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Reset Password</h3>
              <button onClick={() => {
                setResetPasswordUserId(null);
                setResetPasswordValue("");
              }}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-3">
              <input
                type="password"
                placeholder="New Password"
                value={resetPasswordValue}
                onChange={(e) => setResetPasswordValue(e.target.value)}
className="w-full p-2 border rounded"
              />
              <div className="flex gap-2">
                <Button onClick={handleResetPassword} className="flex-1">
                  Reset Password
                </Button>
                <Button 
                  variant="secondary" 
                  onClick={() => {
                    setResetPasswordUserId(null);
                    setResetPasswordValue("");
                  }} 
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )}

{showPasswordChange && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <Card className="w-full max-w-md bg-white">
          <CardContent className="bg-white">
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-red-800">Change Your Password</h3>
              <p className="text-sm text-gray-600 mt-2">
                Your administrator has reset your password. Please choose a new password to continue.
              </p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  New Password
                </label>
                <input
                  type="password"
                  placeholder="Enter new password"
                  value={newPasswordValue}
                  onChange={(e) => setNewPasswordValue(e.target.value)}
                  className="w-full p-3 border rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  placeholder="Confirm new password"
                  value={confirmPasswordValue}
                  onChange={(e) => setConfirmPasswordValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handlePasswordChange()}
                  className="w-full p-3 border rounded"
                />
              </div>
              {passwordChangeError && (
                <p className="text-red-600 text-sm">{passwordChangeError}</p>
              )}
              <Button onClick={handlePasswordChange} className="w-full">
                Change Password
              </Button>
              <p className="text-xs text-gray-500 text-center">
                You must change your password before accessing the application
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    )}
	
      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
        <div className="grid grid-cols-4 h-16">
          {/* Bulletins */}
          <button
            onClick={() => setView("bulletins")}
            className={`flex flex-col items-center justify-center gap-1 ${
              view === "bulletins" ? "text-red-700 bg-red-50" : "text-gray-600"
            }`}
          >
            <div className="relative">
              <Megaphone className="h-5 w-5" />
              {allBulletins.filter(b => !readBulletins.includes(b.id)).length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                  {allBulletins.filter(b => !readBulletins.includes(b.id)).length}
                </span>
              )}
            </div>
            <span className="text-[10px] font-medium">Bulletins</span>
          </button>

          {/* Inbox */}
          <button
            onClick={() => setView("inbox")}
            className={`flex flex-col items-center justify-center gap-1 ${
              view === "inbox" ? "text-red-700 bg-red-50" : "text-gray-600"
            }`}
          >
            <div className="relative">
              <Inbox className="h-5 w-5" />
              {inbox.filter(msg => !readMessages.includes(msg.id) && msg.sender_id !== user.id).length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                  {inbox.filter(msg => !readMessages.includes(msg.id) && msg.sender_id !== user.id).length}
                </span>
              )}
            </div>
            <span className="text-[10px] font-medium">Inbox</span>
          </button>

          {/* New Message */}
          <button
            onClick={() => setView("compose")}
            className={`flex flex-col items-center justify-center gap-1 ${
              view === "compose" ? "text-red-700 bg-red-50" : "text-gray-600"
            }`}
          >
            <PlusCircle className="h-5 w-5" />
            <span className="text-[10px] font-medium">New</span>
          </button>

          {/* Admin Panel or Logout */}
{(user.role === 'admin' || user.role === 'super_user' || user.roles?.includes('admin') || user.roles?.includes('super_user')) ? (
            <button
              onClick={() => setView("users")}
              className={`flex flex-col items-center justify-center gap-1 ${
                view === "users" ? "text-red-700 bg-red-50" : "text-gray-600"
              }`}
            >
              <div className="relative">
                <Users className="h-5 w-5" />
                {pendingUsers.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                    {pendingUsers.length}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium">Admin</span>
            </button>
          ) : (
            <button
              onClick={handleLogout}
              className="flex flex-col items-center justify-center gap-1 text-gray-600"
            >
              <LogOut className="h-5 w-5" />
              <span className="text-[10px] font-medium">Logout</span>
            </button>
          )}
        </div>
      </div>
</div>

      {/* Fullscreen Image Modal */}
      {fullscreenImg && (
        <div
          className="fixed inset-0 bg-black bg-opacity-95 flex items-center justify-center z-[100]"
          onClick={() => setFullscreenImg(null)}
        >
          <button
            onClick={() => setFullscreenImg(null)}
            className="absolute top-4 right-4 text-white bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-80 transition"
          >
            <X className="h-8 w-8" />
          </button>
          <img
            src={fullscreenImg}
            alt="Fullscreen"
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Fullscreen PDF Modal */}
      {fullscreenPdf && (
        <div
          className="fixed inset-0 bg-black bg-opacity-95 flex flex-col z-[100]"
          onClick={() => setFullscreenPdf(null)}
        >
          <div className="flex items-center justify-end p-3 flex-shrink-0">
            <button
              onClick={() => setFullscreenPdf(null)}
              className="text-white bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-80 transition"
            >
              <X className="h-8 w-8" />
            </button>
          </div>
          <div className="flex-1 px-4 pb-4" onClick={(e) => e.stopPropagation()}>
            <iframe
              src={fullscreenPdf}
              className="w-full h-full rounded"
              title="PDF Viewer"
            />
          </div>
        </div>
      )}

      {/* Copyright footer */}
      <div className="fixed bottom-2 right-4 text-xs text-gray-400">
        © Jake Thibeault 2025
      </div>
    </div>
  );
}