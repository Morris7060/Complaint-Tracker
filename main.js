function portalApp() {
  return {
    isSidebarOpen: true,
    view: 'dashboard',
    pageTitle: 'Dashboard',
    currentUser: { name: 'Erick', role: 'Administrator' },
    
    // Time State
    currentTime: '',
    systemDate: '',
    
    // Header Toggles
    showNotifications: false,
    showLanguage: false,

    // --- 1. DATA STORES ---
    
    itOfficers: ['Sarah Jenkins (Network)', 'Mike Ross (Software)', 'David Kim (Hardware)', 'Alice Wu (Security)'],
    positions: ['Customer', 'Supervisor', 'Agent', 'Others'],
    statuses: ['Pending', 'In Progress', 'Completed', 'Resolved'],
    priorities: ['Low', 'Medium', 'High', 'Critical'],
    terminalTypes: ['Android Smart POS', 'Linux Classic', 'mPOS (Bluetooth)'],
    posStatuses: ['New Request', 'Configuring', 'Ready for Delivery', 'Deployed'],
    contactTypes: ['Internal', 'Vendor', 'Partner', 'Client'],
    reportTypes: ['PDF', 'Excel', 'CSV'],
    languages: [
        { code: 'en', name: 'English', flag: '🇺🇸' },
        { code: 'fr', name: 'Français', flag: '🇫🇷' },
        { code: 'es', name: 'Español', flag: '🇪🇸' }
    ],

    // Notification Data
    notifications: [
        { id: 1, title: 'New Complaint', time: '5 min ago', read: false },
        { id: 2, title: 'System Update', time: '1 hour ago', read: false },
        { id: 3, title: 'POS Offline', time: '2 hours ago', read: true }
    ],

    // Data Arrays
    recentActivities: [
       { id: 1, action: 'New Complaint Logged', details: 'CMP-1001 (Connection Issue)', user: 'Erick', time: '10 mins ago', icon: 'alert-circle', color: 'bg-sky-100 text-sky-600' },
       { id: 2, action: 'POS Request Approved', details: 'Merchant: Super Supermarket', user: 'Sarah Jenkins', time: '2 hours ago', icon: 'check-circle', color: 'bg-green-100 text-green-600' },
       { id: 3, action: 'User Created', details: 'New Agent: John Doe', user: 'Erick', time: '1 day ago', icon: 'user-plus', color: 'bg-blue-100 text-blue-600' }
    ],

    complaints: [
      { id: 101, no: 'CMP-1001', agent: 'Erick', date: '2025-11-20', time: '08:30', text: 'POS Terminal failing to connect to server.', position: 'Customer', contact: '555-0123', address: 'Sinkor, Monrovia', solutionTime: '24 Hours', status: 'Completed', priority: 'High', isEscalated: true, escalatedBy: 'Erick', escalatedTo: 'Sarah Jenkins (Network)', proof: 'network-fix-log.pdf' },
      { id: 102, no: 'CMP-1002', agent: 'John Doe', date: '2025-11-19', time: '14:15', text: 'Login failure on mobile app.', position: 'Agent', contact: '555-9876', address: 'Branch 4', solutionTime: '1 Hour', status: 'Completed', priority: 'Medium', isEscalated: false, escalatedBy: '', escalatedTo: '', proof: '' }
    ],

    posRequests: [
      { id: 201, merchant: 'Super Supermarket', date: '2025-11-20', type: 'Android Smart POS', quantity: 2, address: 'Sinkor', contact: '0777-000-000', assignedTo: 'David Kim', status: 'New Request' },
      { id: 202, merchant: 'Quick Pharmacy', date: '2025-11-18', type: 'mPOS (Bluetooth)', quantity: 1, address: 'Paynesville', contact: '0888-111-222', assignedTo: 'Mike Ross', status: 'Deployed' }
    ],

    customers: [
      { id: 1, name: 'Alice Johnson', email: 'alice@gmail.com', phone: '0886-123-456', region: 'Montserrado', type: 'Merchant' }
    ],
    
    contacts: [
      { id: 1, name: 'Tech Support Hotline', role: 'Internal Support', number: '111-222-333', email: 'support@bluestar.com', type: 'Internal' }
    ],

    knowledgeBase: [
      { id: 1, title: 'How to Reset POS', category: 'Hardware', date: '2025-01-10', content: 'Hold power button for 10 seconds...' }
    ],

    faqs: [
      { id: 1, q: 'How to reset POS?', a: 'Hold power button for 10 seconds.', open:false }
    ],

    users: [
      { id: 1, name: 'Erick', email: 'erick@bluestar.com', role: 'Administrator', status: 'Active', access: 'Full' }
    ],

    notes: [{ id: 1, title: 'Meeting Reminder', content: 'Staff meeting at 10 AM Friday.', date: '2025-11-20', color: 'bg-yellow-100' }],
    
    reports: [
        { id: 1, name: 'Weekly_Complaint_Summary.pdf', type: 'PDF', date: '2025-11-19', size: '1.2 MB' },
        { id: 2, name: 'POS_Deployment_Log.csv', type: 'CSV', date: '2025-11-18', size: '450 KB' }
    ],


    // --- 2. STATE MANAGEMENT ---
    isEditing: false,
    editId: null,
    
    // Modal Flags
    showComplaintForm: false,
    showPOSForm: false,
    showContactForm: false,
    showCustomerForm: false,
    showKBForm: false,
    showFAQForm: false,
    showUserForm: false,
    showProofModal: false, // State for the proof modal
    showReportForm: false,
    showNoteForm: false,

    // Form Objects
    complaintForm: { no: '', agent: '', date: '', time: '', text: '', position: 'Customer', contact: '', address: '', solutionTime: '', status: 'Pending', priority: 'Medium', isEscalated: false, escalatedTo: '', escalatedBy: '' },
    posForm: { merchant: '', date: '', type: 'Android Smart POS', quantity: 1, address: '', contact: '', assignedTo: '', status: 'New Request' },
    contactForm: { name: '', role: '', number: '', email: '', type: 'Partner' },
    customerForm: { name: '', email: '', phone: '', region: '', type: 'Merchant' },
    kbForm: { title: '', category: 'General', content: '' },
    faqForm: { q: '', a: '' },
    userForm: { name: '', email: '', role: 'Support Agent', status: 'Active' },
    proofForm: { id: null, file: '', note: '' },
    reportForm: { name: '', type: 'PDF', date: '' },
    noteForm: { title: '', content: '', color: 'bg-yellow-100' },


    // --- 3. CALCULATED PROPERTIES (FOR DASHBOARD CHARTS) ---
    get totalComplaints() { return this.complaints.length; },
    get pendingComplaints() { return this.complaints.filter(c => c.status === 'Pending').length; },
    get escalatedCount() { return this.complaints.filter(c => c.isEscalated && c.status !== 'Resolved' && c.status !== 'Completed').length; },
    get posPending() { return this.posRequests.filter(p => p.status === 'New Request').length; },

    get completedEscalations() { // NEW COMPUTED PROPERTY
        return this.complaints.filter(c => c.isEscalated && (c.status === 'Completed' || c.status === 'Resolved') && c.proof);
    },

    get complaintPieStyle() {
      const total = this.complaints.length || 1;
      const pending = this.complaints.filter(c => c.status === 'Pending').length;
      const progress = this.complaints.filter(c => c.status === 'In Progress').length;
      const p1 = (pending / total) * 100;
      const p2 = p1 + ((progress / total) * 100);
      return `background: conic-gradient(#9ca3af 0% ${p1}%, #38bdf8 ${p1}% ${p2}%, #22c55e ${p2}% 100%)`;
    },

    get escalationPieStyle() {
        const escalations = this.complaints.filter(c => c.isEscalated);
        const total = escalations.length || 1;
        const resolved = escalations.filter(c => c.status === 'Resolved' || c.status === 'Completed').length;
        const p1 = (resolved / total) * 100;
        // Green for Resolved/Completed, Red for Open
        return `background: conic-gradient(#22c55e 0% ${p1}%, #e11d48 ${p1}% 100%)`;
    },

    get posPieStyle() {
        const total = this.posRequests.length || 1;
        const newReq = this.posRequests.filter(p => p.status === 'New Request').length;
        const deployed = this.posRequests.filter(p => p.status === 'Deployed').length;
        const p1 = (newReq / total) * 100;
        const p2 = p1 + ((deployed / total) * 100);
        // Blue for New, Green for Deployed, Yellow for Others (Configuring/Ready)
        return `background: conic-gradient(#3b82f6 0% ${p1}%, #22c55e ${p1}% ${p2}%, #eab308 ${p2}% 100%)`;
    },
    
    get greeting() {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    },

    get unreadNotifs() {
        return this.notifications.filter(n => !n.read).length;
    },


    // --- 4. NAVIGATION ---
    nav: [
      { label: 'Dashboard', view: 'dashboard', icon: 'layout-dashboard' },
      { label: 'Complaints', view: 'complaints', icon: 'alert-circle', badge: 2 },
      { label: 'POS Requests', view: 'pos', icon: 'credit-card' },
      { label: 'Escalation (Open)', view: 'escalation', icon: 'corner-up-right' }, // Changed label for clarity
      { label: 'Escalation (Completed)', view: 'completed-escalation', icon: 'shield-check' }, // NEW ITEM
      { label: 'Customers', view: 'customers', icon: 'users' },
      { label: 'Knowledge Base', view: 'knowledge', icon: 'book-open' },
      { label: 'FAQs', view: 'faqs', icon: 'help-circle' },
      { label: 'Manage Users', view: 'users', icon: 'user-cog' },
      { label: 'Contacts', view: 'contacts', icon: 'phone-call' },
      { label: 'Notes', view: 'notes', icon: 'sticky-note' },
      { label: 'Reports', view: 'reports', icon: 'file-text' },
    ],

    changeView(v) { 
        this.view = v; 
        this.pageTitle = this.nav.find(item => item.view === v).label;
        this.isSidebarOpen = false;
        this.resetAllForms();
        this.$nextTick(() => lucide.createIcons()); 
    },

    // --- 5. CRUD ACTIONS ---
    resetAllForms() {
        this.showComplaintForm = false;
        this.showPOSForm = false;
        this.showContactForm = false;
        this.showCustomerForm = false;
        this.showKBForm = false;
        this.showFAQForm = false;
        this.showUserForm = false;
        this.showProofModal = false;
        this.showReportForm = false;
        this.showNoteForm = false;
        this.showNotifications = false;
        this.showLanguage = false;
        this.isEditing = false;
        this.editId = null;
    },

    saveGeneric(arrayName, formObj, idProp = 'id') {
        if(this.isEditing) {
            const idx = this[arrayName].findIndex(i => i[idProp] === this.editId);
            if (idx > -1) this[arrayName][idx] = { ...formObj, [idProp]: this.editId };
        } else {
            this[arrayName].unshift({ ...formObj, [idProp]: Date.now() });
            this.recentActivities.unshift({
                id: Date.now(), 
                action: 'New Item Added', 
                details: `Added to ${arrayName}`, 
                user: this.currentUser.name, 
                time: 'Just now', 
                icon: 'plus-circle', 
                color: 'bg-sky-100 text-sky-600'
            });
        }
        this.resetAllForms();
        this.$nextTick(() => lucide.createIcons());
    },

    // Complaint
    startNewComplaint() { 
        this.changeView('complaints'); // Switch view first
        this.complaintForm = { no: 'CMP-'+Math.floor(Math.random()*9000), agent: this.currentUser.name, date: new Date().toISOString().split('T')[0], time: '09:00', text: '', position: 'Customer', status: 'Pending', priority: 'Medium', isEscalated: false };
        this.showComplaintForm = true;
        this.$nextTick(() => lucide.createIcons());
    },
    saveComplaint() { 
        if(this.complaintForm.isEscalated && !this.complaintForm.escalatedBy) this.complaintForm.escalatedBy = this.currentUser.name;
        this.saveGeneric('complaints', this.complaintForm);
    },
    editComplaint(id) {
        const item=this.complaints.find(c=>c.id===id);
        this.complaintForm={...item};
        this.isEditing=true;
        this.editId=id;
        this.showComplaintForm=true;
        this.$nextTick(()=>lucide.createIcons());
    },
    deleteComplaint(id) { if(confirm('Delete?')) this.complaints=this.complaints.filter(c=>c.id!==id); },
    updateComplaintStatus(id, newStatus) {
        const idx = this.complaints.findIndex(c => c.id === id);
        if(idx > -1) {
            this.complaints[idx].status = newStatus;
            this.recentActivities.unshift({
                id: Date.now(), 
                action: 'Status Update', 
                details: `Complaint ${this.complaints[idx].no} set to ${newStatus}`, 
                user: this.currentUser.name, 
                time: 'Just now', 
                icon: newStatus === 'Completed' ? 'check-circle' : 'loader', 
                color: newStatus === 'Completed' ? 'bg-green-100 text-green-600' : 'bg-sky-100 text-sky-600'
            });
        }
    },
    
    // POS
    startNewPOS() { 
        this.changeView('pos'); // Switch view first
        this.posForm={merchant:'', date: new Date().toISOString().split('T')[0], type:'Android Smart POS', quantity:1, status:'New Request'};
        this.showPOSForm=true;
        this.$nextTick(()=>lucide.createIcons());
    },
    savePOS() { this.saveGeneric('posRequests', this.posForm); },
    editPOS(id) {
        const item=this.posRequests.find(p=>p.id===id);
        this.posForm={...item};
        this.isEditing=true;
        this.editId=id;
        this.showPOSForm=true;
    },
    deletePOS(id) { if(confirm('Delete?')) this.posRequests=this.posRequests.filter(p=>p.id!==id); },
    updatePOSStatus(id, newStatus) {
        const idx = this.posRequests.findIndex(p => p.id === id);
        if(idx > -1) {
            this.posRequests[idx].status = newStatus;
            this.recentActivities.unshift({
                id: Date.now(), 
                action: 'POS Status Update', 
                details: `Request for ${this.posRequests[idx].merchant} set to ${newStatus}`, 
                user: this.currentUser.name, 
                time: 'Just now', 
                icon: 'monitor', 
                color: 'bg-emerald-100 text-emerald-600'
            });
        }
    },

    // Customers
    startNewCustomer() { this.customerForm={name:'', email:'', phone:'', region:'', type:'Merchant'}; this.showCustomerForm=true; },
    saveCustomer() { this.saveGeneric('customers', this.customerForm); },
    editCustomer(id) {
        const item=this.customers.find(c=>c.id===id);
        this.customerForm={...item};
        this.isEditing=true;
        this.editId=id;
        this.showCustomerForm=true;
    },
    deleteCustomer(id) { if(confirm('Delete Customer?')) this.customers=this.customers.filter(c=>c.id!==id); },

    // Knowledge Base
    startNewKB() { this.kbForm={title:'', category:'General', content:''}; this.showKBForm=true; },
    saveKB() { this.saveGeneric('knowledgeBase', this.kbForm); },
    editKB(id) {
        const item=this.knowledgeBase.find(k=>k.id===id);
        this.kbForm={...item};
        this.isEditing=true;
        this.editId=id;
        this.showKBForm=true;
    },
    deleteKB(id) { if(confirm('Delete Article?')) this.knowledgeBase=this.knowledgeBase.filter(k=>k.id!==id); },

    // FAQs
    startNewFAQ() { this.faqForm={q:'', a:'', open:false}; this.showFAQForm=true; },
    saveFAQ() { this.saveGeneric('faqs', {...this.faqForm, open: false}); },
    editFAQ(id) {
        const item=this.faqs.find(f=>f.id===id);
        this.faqForm={...item};
        this.isEditing=true;
        this.editId=id;
        this.showFAQForm=true;
    },
    deleteFAQ(id) { if(confirm('Delete FAQ?')) this.faqs=this.faqs.filter(f=>f.id!==id); },

    // Users
    startNewUser() { this.userForm={name:'', email:'', role:'Support Agent', status:'Active'}; this.showUserForm=true; },
    saveUser() {
        const tempPass = 'Welcome123'; 
        const newUser = { ...this.userForm, id: Date.now(), access: 'Limited', tempPassword: tempPass };

        if(this.isEditing) {
            const idx = this.users.findIndex(u => u.id === this.editId);
            if(idx > -1) this.users[idx] = { ...this.userForm, id: this.editId };
        } else {
            this.users.push(newUser);
            alert(`User created! \nUsername: ${newUser.email} \nTemporary Password: ${tempPass}`);
        }
        this.resetAllForms();
    },
    editUser(id) {
        const item=this.users.find(u=>u.id===id);
        this.userForm={...item};
        this.isEditing=true;
        this.editId=id;
        this.showUserForm=true;
    },
    deleteUser(id) { if(confirm('Delete User?')) this.users=this.users.filter(u=>u.id!==id); },

    // Contacts
    startNewContact() { 
        this.changeView('contacts'); // Switch view first
        this.contactForm={name:'', role:'', number:'', email:'', type:'Partner'};
        this.showContactForm=true;
        this.$nextTick(()=>lucide.createIcons());
    },
    saveContact() { this.saveGeneric('contacts', this.contactForm); },
    editContact(id) {
        const item=this.contacts.find(c=>c.id===id);
        this.contactForm={...item};
        this.isEditing=true;
        this.editId=id;
        this.showContactForm=true;
    },
    deleteContact(id) { if(confirm('Delete Contact?')) this.contacts=this.contacts.filter(c=>c.id!==id); },

    // Notes
    startNewNote() { 
        this.resetAllForms(); 
        this.noteForm={title:'', content:'', color:'bg-yellow-100'}; 
        this.showNoteForm=true;
    },
    saveNote() { this.saveGeneric('notes', {...this.noteForm, date: new Date().toISOString().split('T')[0]}); },
    deleteNote(id) { if(confirm('Delete Note?')) this.notes=this.notes.filter(n=>n.id!==id); },

    // Reports
    startNewReport() { 
        this.changeView('reports'); // Switch view first
        this.reportForm={name:'', type:'PDF', date: new Date().toISOString().split('T')[0]};
        this.showReportForm=true;
        this.$nextTick(()=>lucide.createIcons());
    },
    saveReport() { this.saveGeneric('reports', {...this.reportForm, size: (Math.random()*2+0.5).toFixed(1) + ' MB'}); },
    deleteReport(id) { if(confirm('Delete Report?')) this.reports=this.reports.filter(r=>r.id!==id); },

    // --- ESCALATION LOGIC (FIXED) ---

    // Utility function to check if the current user is the assigned officer
    canMarkEscalationCompleted(complaint) {
        // Must be escalated and not yet Completed/Resolved
        if (!complaint.isEscalated || complaint.status === 'Completed' || complaint.status === 'Resolved') {
            return false;
        }
        // Only the assigned officer (or Administrator) can mark it as completed
        return complaint.escalatedTo === this.currentUser.name || this.currentUser.role === 'Administrator';
    },
    
    // RENAMED FUNCTION to prevent conflict with state variable (showProofModal: boolean)
    openProofModal(id) { 
        const item = this.complaints.find(c => c.id === id); 

        // 1. Permission Check
        if (!this.canMarkEscalationCompleted(item)) {
            alert(`Access Denied. Only the Administrator or ${item.escalatedTo} can mark this complaint as completed.`);
            return;
        }

        this.proofForm = {id: id, file: '', note: '', no: item.no}; 
        this.showProofModal = true; 
    },

    submitProof() { 
        const idx = this.complaints.findIndex(c => c.id === this.proofForm.id);

        // 2. Proof Requirement Check
        if (!this.proofForm.file) {
            alert('Proof must be attached to mark an escalated complaint as Completed.');
            return;
        }

        if(idx > -1) { 
            // 3. Status Change to 'Completed'
            this.complaints[idx].status = 'Completed'; 
            this.complaints[idx].proof = this.proofForm.file; 
            
            // Update activity log
            this.recentActivities.unshift({
                id: Date.now(), 
                action: 'Escalation Completed', 
                details: `Complaint ${this.complaints[idx].no}`, 
                user: this.currentUser.name, 
                time: 'Just now', 
                icon: 'check-square', 
                color: 'bg-green-100 text-green-600'
            }); 
        }
        this.showProofModal = false;
    },
    
    // --- LANGUAGE LOGIC ---
    changeLanguage(code) {
        const lang = this.languages.find(l => l.code === code);
        if(lang) {
            alert(`Language changed to ${lang.name}`);
            this.showLanguage = false;
            // In a real app, you would trigger an i18n update here
        }
    },

    logout() {
        if(confirm('Are you sure you want to logout?')) {
            alert('Logging out...');
            location.reload();
        }
    },

    init(){ 
        lucide.createIcons();
        this.updateClock();
        setInterval(() => this.updateClock(), 1000);
    },
    
    updateClock() {
        const now = new Date();
        this.currentTime = now.toLocaleTimeString('en-US', {hour: '2-digit', minute: '2-digit', hour12: true});
        this.systemDate = now.toLocaleDateString('en-US', {weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'});
    }
  }
}