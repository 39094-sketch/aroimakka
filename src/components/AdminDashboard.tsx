import { useState, useEffect } from "react";
import { 
  Users, AlertCircle, PhoneCall, CalendarCheck, CheckCircle, 
  Search, SlidersHorizontal, ArrowDownToLine, RefreshCw, Eye, MessageSquare 
} from "lucide-react";
import { Lead, PestType } from "../types";

export default function AdminDashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [pestFilter, setPestFilter] = useState<string>("all");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  // Load leads from API
  const fetchLeads = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/leads");
      if (response.ok) {
        const data = await response.json();
        setLeads(data);
      }
    } catch (err) {
      console.error("Error fetching leads:", err);
      // Fallback to localstorage leads if network fails
      const fallbackLeads = JSON.parse(localStorage.getItem("aroimakka_local_leads") || "[]");
      setLeads(fallbackLeads);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: Lead['status']) => {
    setActionLoading(id);
    try {
      const response = await fetch(`/api/leads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        const updatedLead = await response.json();
        setLeads((prev) => prev.map((l) => (l.id === id ? updatedLead : l)));
        if (selectedLead && selectedLead.id === id) {
          setSelectedLead(updatedLead);
        }
      }
    } catch (err) {
      console.error("Error updating status:", err);
      // Handle local storage update if network failed
      const existing = JSON.parse(localStorage.getItem("aroimakka_local_leads") || "[]");
      const updated = existing.map((l: Lead) => l.id === id ? { ...l, status: newStatus } : l);
      localStorage.setItem("aroimakka_local_leads", JSON.stringify(updated));
      setLeads(updated);
    } finally {
      setActionLoading(null);
    }
  };

  // Metrics Calculations
  const totalLeadsCount = leads.length;
  const newLeadsCount = leads.filter((l) => l.status === "New").length;
  const contactedLeadsCount = leads.filter((l) => l.status === "Contacted").length;
  const scheduledLeadsCount = leads.filter((l) => l.status === "Scheduled").length;
  const completedLeadsCount = leads.filter((l) => l.status === "Completed").length;

  // Filter & Search logic
  const filteredLeads = leads.filter((lead) => {
    const matchesSearch = 
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.phone.includes(search) ||
      lead.email.toLowerCase().includes(search.toLowerCase()) ||
      lead.address.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === "all" || lead.status === statusFilter;
    const matchesPest = pestFilter === "all" || lead.pestType === pestFilter;

    return matchesSearch && matchesStatus && matchesPest;
  });

  // Simulated Export CSV
  const handleExportCSV = () => {
    if (filteredLeads.length === 0) return;
    const headers = "ID,Name,Phone,Email,Pest Type,Address,Message,Status,Created At\n";
    const csvContent = filteredLeads.map((l) => (
      `"${l.id}","${l.name}","${l.phone}","${l.email}","${l.pestType}","${l.address.replace(/"/g, '""')}","${l.message.replace(/"/g, '""')}","${l.status}","${l.createdAt}"`
    )).join("\n");

    const blob = new Blob([headers + csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `aroimakka_leads_export_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusBadgeStyles = (status: Lead['status']) => {
    switch (status) {
      case "New": return "bg-red-50 text-red-700 border-red-100";
      case "Contacted": return "bg-blue-50 text-blue-700 border-blue-100";
      case "Scheduled": return "bg-amber-50 text-amber-700 border-amber-100";
      case "Completed": return "bg-emerald-50 text-emerald-700 border-emerald-100";
      default: return "bg-slate-50 text-slate-700 border-slate-100";
    }
  };

  return (
    <section className="py-12 bg-slate-50 min-h-[calc(100vh-80px)]" id="admin-dashboard-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-slate-900 tracking-tight">
              Aroimakka Leads Console
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Securely monitor, contact, and schedule treatments for prospective leads.
            </p>
          </div>

          <div className="flex gap-2 self-stretch sm:self-auto">
            <button
              onClick={fetchLeads}
              className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              id="dashboard-refresh-btn"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Sync</span>
            </button>
            <button
              onClick={handleExportCSV}
              disabled={filteredLeads.length === 0}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
              id="dashboard-export-btn"
            >
              <ArrowDownToLine className="h-3.5 w-3.5" />
              <span>Export CSV ({filteredLeads.length})</span>
            </button>
          </div>
        </div>

        {/* Overview Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4" id="dashboard-metrics-grid">
          {/* Total */}
          <div className="bg-white border border-slate-100 p-5 rounded-2.5xl shadow-sm space-y-3">
            <div className="flex justify-between items-center text-slate-400">
              <Users className="h-5 w-5 text-slate-600" />
              <span className="text-[10px] font-bold tracking-widest uppercase">Total</span>
            </div>
            <div>
              <span className="font-display text-2xl font-black text-slate-900 block leading-tight">{totalLeadsCount}</span>
              <span className="text-[10px] text-slate-400 font-semibold block">Captured Quotes</span>
            </div>
          </div>

          {/* New */}
          <div className="bg-white border border-slate-100 p-5 rounded-2.5xl shadow-sm space-y-3">
            <div className="flex justify-between items-center text-red-500">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <span className="text-[10px] font-bold tracking-widest uppercase text-red-500">New</span>
            </div>
            <div>
              <span className="font-display text-2xl font-black text-red-600 block leading-tight">{newLeadsCount}</span>
              <span className="text-[10px] text-slate-400 font-semibold block">Awaiting Action</span>
            </div>
          </div>

          {/* Contacted */}
          <div className="bg-white border border-slate-100 p-5 rounded-2.5xl shadow-sm space-y-3">
            <div className="flex justify-between items-center text-blue-500">
              <PhoneCall className="h-5 w-5 text-blue-600" />
              <span className="text-[10px] font-bold tracking-widest uppercase text-blue-500">Contacted</span>
            </div>
            <div>
              <span className="font-display text-2xl font-black text-blue-600 block leading-tight">{contactedLeadsCount}</span>
              <span className="text-[10px] text-slate-400 font-semibold block">Under Negotiation</span>
            </div>
          </div>

          {/* Scheduled */}
          <div className="bg-white border border-slate-100 p-5 rounded-2.5xl shadow-sm space-y-3">
            <div className="flex justify-between items-center text-amber-500">
              <CalendarCheck className="h-5 w-5 text-amber-600" />
              <span className="text-[10px] font-bold tracking-widest uppercase text-amber-500">Scheduled</span>
            </div>
            <div>
              <span className="font-display text-2xl font-black text-amber-600 block leading-tight">{scheduledLeadsCount}</span>
              <span className="text-[10px] text-slate-400 font-semibold block">Visits Programmed</span>
            </div>
          </div>

          {/* Completed */}
          <div className="bg-white border border-slate-100 p-5 rounded-2.5xl shadow-sm col-span-2 lg:col-span-1 space-y-3">
            <div className="flex justify-between items-center text-emerald-500">
              <CheckCircle className="h-5 w-5 text-emerald-600" />
              <span className="text-[10px] font-bold tracking-widest uppercase text-emerald-500">Completed</span>
            </div>
            <div>
              <span className="font-display text-2xl font-black text-emerald-600 block leading-tight">{completedLeadsCount}</span>
              <span className="text-[10px] text-slate-400 font-semibold block">Safely Terminated</span>
            </div>
          </div>
        </div>

        {/* Database Search & Lead Board */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Table / List Panel (Col 8) */}
          <div className="lg:col-span-8 bg-white border border-slate-100 shadow-sm rounded-3xl overflow-hidden">
            
            {/* Search/Filter Bar */}
            <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
              
              {/* Search text box */}
              <div className="relative flex-grow max-w-md">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, phone, email, or address..."
                  className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-800 transition-colors focus:outline-none"
                  id="dashboard-search-input"
                />
              </div>

              {/* Status and Pest Filters */}
              <div className="flex gap-2">
                {/* Pest category dropdown */}
                <select
                  value={pestFilter}
                  onChange={(e) => setPestFilter(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-600 font-medium focus:outline-none focus:border-blue-500"
                  id="dashboard-filter-pest"
                >
                  <option value="all">All Pests</option>
                  <option value="Rats">Rats</option>
                  <option value="Insects">Insects</option>
                  <option value="Termites">Termites</option>
                  <option value="Disinfection">Disinfection</option>
                  <option value="Other">Other</option>
                </select>

                {/* Status dropdown */}
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-600 font-medium focus:outline-none focus:border-blue-500"
                  id="dashboard-filter-status"
                >
                  <option value="all">All Statuses</option>
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Scheduled">Scheduled</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

            </div>

            {/* List Body */}
            {loading ? (
              <div className="p-16 text-center text-slate-400">
                <RefreshCw className="h-8 w-8 animate-spin mx-auto text-blue-500 mb-4" />
                <p className="text-sm font-medium">Fetching lead spreadsheet...</p>
              </div>
            ) : filteredLeads.length === 0 ? (
              <div className="p-16 text-center space-y-2 text-slate-400">
                <SlidersHorizontal className="h-8 w-8 mx-auto mb-2 text-slate-300" />
                <p className="text-sm font-medium">No matches found</p>
                <p className="text-xs">Try relaxing your keyword parameters or status filters.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse" id="leads-spreadsheet-table">
                  <thead>
                    <tr className="bg-slate-50/50 text-[10px] font-extrabold uppercase text-slate-400 tracking-wider border-b border-slate-100">
                      <th className="px-6 py-4">Client Name</th>
                      <th className="px-6 py-4">Contact Detail</th>
                      <th className="px-6 py-4">Pest / Problem</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">View Detail</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredLeads.map((lead) => (
                      <tr 
                        key={lead.id}
                        className={`hover:bg-slate-50/30 transition-colors cursor-pointer ${
                          selectedLead?.id === lead.id ? "bg-blue-50/20" : ""
                        }`}
                        onClick={() => setSelectedLead(lead)}
                        id={`lead-row-${lead.id}`}
                      >
                        {/* Name */}
                        <td className="px-6 py-4.5">
                          <span className="font-semibold text-sm text-slate-900 block">{lead.name}</span>
                          <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">
                            {new Date(lead.createdAt).toLocaleDateString()} at {new Date(lead.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                          </span>
                        </td>

                        {/* Contacts */}
                        <td className="px-6 py-4.5 text-xs text-slate-600">
                          <span className="block font-medium">{lead.phone}</span>
                          <span className="block text-slate-400 font-mono mt-0.5">{lead.email}</span>
                        </td>

                        {/* Pest */}
                        <td className="px-6 py-4.5">
                          <span className="inline-flex px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-800 border border-slate-200 uppercase tracking-wide">
                            {lead.pestType}
                          </span>
                        </td>

                        {/* Status */}
                        <td className="px-6 py-4.5">
                          <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusBadgeStyles(lead.status)}`}>
                            {lead.status}
                          </span>
                        </td>

                        {/* Details Arrow */}
                        <td className="px-6 py-4.5 text-right">
                          <button
                            onClick={() => setSelectedLead(lead)}
                            className="p-1.5 hover:bg-slate-100 text-slate-500 hover:text-blue-600 rounded-lg transition-colors cursor-pointer"
                          >
                            <Eye className="h-4.5 w-4.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </div>

          {/* Right Lead Inspection Detail Panel (Col 4) */}
          <div className="lg:col-span-4 bg-white border border-slate-100 shadow-sm rounded-3xl p-6 space-y-6">
            <h3 className="text-sm font-bold font-display uppercase text-slate-400 tracking-wider">
              Lead Inspector
            </h3>

            {selectedLead ? (
              <div className="space-y-6" id="lead-inspector-card">
                
                {/* Client Basic */}
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Selected Profile</span>
                  <h4 className="font-display font-bold text-lg text-slate-900 leading-tight">{selectedLead.name}</h4>
                  <p className="text-xs text-slate-500 font-medium">ID: <span className="font-mono">{selectedLead.id}</span></p>
                </div>

                {/* Status action toggles */}
                <div className="space-y-2 border-t border-slate-100 pt-4">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Progress workflow</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleUpdateStatus(selectedLead.id, "Contacted")}
                      disabled={actionLoading === selectedLead.id || selectedLead.status === "Contacted"}
                      className="px-3 py-2 bg-blue-50 hover:bg-blue-100 disabled:bg-slate-100 disabled:text-slate-400 text-blue-700 text-xs font-semibold rounded-xl border border-blue-100/50 cursor-pointer transition-colors"
                      id="workflow-contacted"
                    >
                      Mark Contacted
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(selectedLead.id, "Scheduled")}
                      disabled={actionLoading === selectedLead.id || selectedLead.status === "Scheduled"}
                      className="px-3 py-2 bg-amber-50 hover:bg-amber-100 disabled:bg-slate-100 disabled:text-slate-400 text-amber-700 text-xs font-semibold rounded-xl border border-amber-100/50 cursor-pointer transition-colors"
                      id="workflow-scheduled"
                    >
                      Schedule Visit
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(selectedLead.id, "Completed")}
                      disabled={actionLoading === selectedLead.id || selectedLead.status === "Completed"}
                      className="px-3 py-2 bg-emerald-50 hover:bg-emerald-100 disabled:bg-slate-100 disabled:text-slate-400 text-emerald-700 text-xs font-semibold rounded-xl border border-emerald-100/50 col-span-2 cursor-pointer transition-colors"
                      id="workflow-completed"
                    >
                      Mark Treatment Completed
                    </button>
                  </div>
                </div>

                {/* Contact Coordinates */}
                <div className="space-y-3.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Customer Details</span>
                  <div className="space-y-1.5">
                    <div>
                      <span className="text-[10px] text-slate-400 font-semibold block uppercase">Phone Number</span>
                      <a href={`tel:${selectedLead.phone}`} className="font-semibold text-slate-900 hover:underline">{selectedLead.phone}</a>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-semibold block uppercase">Email Address</span>
                      <a href={`mailto:${selectedLead.email}`} className="font-semibold text-slate-900 hover:underline">{selectedLead.email}</a>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-semibold block uppercase">Service Address</span>
                      <p className="font-medium text-slate-800 leading-relaxed">{selectedLead.address || "No address supplied"}</p>
                    </div>
                  </div>
                </div>

                {/* Sighting Description */}
                <div className="space-y-2 border-t border-slate-100 pt-4">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <MessageSquare className="h-3.5 w-3.5 text-blue-500" />
                    <span>Customer message details</span>
                  </span>
                  <div className="bg-slate-50 p-4.5 rounded-2xl border border-slate-100 text-xs text-slate-600 max-h-[140px] overflow-y-auto leading-relaxed">
                    {selectedLead.message || "No comments supplied."}
                  </div>
                </div>

              </div>
            ) : (
              /* Inspection placeholder */
              <div className="flex flex-col items-center justify-center text-center py-16 space-y-3 text-slate-400" id="lead-inspector-placeholder">
                <Users className="h-10 w-10 text-slate-300" />
                <div className="max-w-xs space-y-0.5">
                  <h4 className="text-xs font-bold text-slate-700 uppercase">Awaiting Selection</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Click any lead row in the spreadsheet to open details, change status, or review treatment reports.
                  </p>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
