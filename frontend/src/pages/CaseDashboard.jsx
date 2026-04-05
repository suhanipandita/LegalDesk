import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getCases, createCase, reset } from '../store/caseSlice';
import { Scale, Plus, Search, Calendar, ChevronRight, Hash, User, Briefcase, Loader2, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const CaseDashboard = () => {
  const dispatch = useDispatch();
  const { cases, isLoading, isError, message } = useSelector((state) => state.cases);
  const { user } = useSelector((state) => state.auth);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    caseNo: '',
    title: '',
    parties: '',
    court: '',
    category: 'Civil',
    description: ''
  });

  useEffect(() => {
    dispatch(getCases());
    return () => dispatch(reset());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const caseData = {
      ...formData,
      parties: formData.parties.split(',').map(p => p.trim())
    };
    dispatch(createCase(caseData));
    setShowModal(false);
    setFormData({ caseNo: '', title: '', parties: '', court: '', category: 'Civil', description: '' });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-primary-600 p-2.5 rounded-xl shadow-lg shadow-primary-600/20">
              <Scale className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Legal Management</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right mr-4 hidden sm:block">
              <p className="text-sm font-bold text-slate-900">{user?.name}</p>
              <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
            </div>
            <button 
              onClick={() => setShowModal(true)}
              className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-primary-600/20"
            >
              <Plus className="h-5 w-5" />
              New Case
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-sm font-bold mb-1 uppercase tracking-wider">Total Matters</p>
            <p className="text-3xl font-black text-slate-900">{cases.length}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-sm font-bold mb-1 uppercase tracking-wider">Pending Hearings</p>
            <p className="text-3xl font-black text-amber-600">{cases.filter(c => c.status === 'hearing').length}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-sm font-bold mb-1 uppercase tracking-wider">Active Clients</p>
            <p className="text-3xl font-black text-primary-600">--</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-sm font-bold mb-1 uppercase tracking-wider">Storage Used</p>
            <p className="text-3xl font-black text-slate-900">12%</p>
          </div>
        </div>

        {/* Case List */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <h2 className="text-lg font-bold text-slate-900">Active Cases</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search cases..." 
                className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              />
            </div>
          </div>

          {isLoading ? (
            <div className="p-20 flex flex-col items-center justify-center text-slate-500">
              <Loader2 className="h-10 w-10 animate-spin mb-4 text-primary-600" />
              <p className="font-bold">Loading your legal database...</p>
            </div>
          ) : cases.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-slate-400 text-sm font-bold uppercase tracking-widest bg-slate-50/50">
                    <th className="px-6 py-4">Case Details</th>
                    <th className="px-6 py-4">Stage</th>
                    <th className="px-6 py-4">Parties</th>
                    <th className="px-6 py-4">Next Hearing</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {cases.map((c) => (
                    <tr key={c._id} className="hover:bg-slate-50 transition-colors group">
                      <td className="px-6 py-6">
                        <div className="flex items-center gap-4">
                          <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-slate-600">
                            {c.category[0]}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 group-hover:text-primary-600 transition-colors">{c.title}</p>
                            <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                              <Hash className="h-3 w-3" />
                              <span>{c.caseNo}</span>
                              <span className="text-slate-300">•</span>
                              <Briefcase className="h-3 w-3" />
                              <span>{c.court}</span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${
                          c.status === 'hearing' ? 'bg-amber-100 text-amber-700' : 
                          c.status === 'disposed' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {c.status}
                        </span>
                      </td>
                      <td className="px-6 py-6 text-sm text-slate-600">
                        {c.parties.slice(0, 2).join(', ')}
                        {c.parties.length > 2 && ' + more'}
                      </td>
                      <td className="px-6 py-6 font-medium text-slate-700">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-slate-400" />
                          {c.nextHearingDate ? new Date(c.nextHearingDate).toLocaleDateString() : 'N/A'}
                        </div>
                      </td>
                      <td className="px-6 py-6 text-right">
                        <Link to={`/cases/${c._id}`} className="p-2 hover:bg-primary-50 rounded-lg inline-block transition-colors group">
                          <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-primary-600" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-20 text-center flex flex-col items-center">
              <div className="bg-slate-100 p-6 rounded-full mb-6">
                <AlertCircle className="h-10 w-10 text-slate-400" />
              </div>
              <p className="text-xl font-bold text-slate-900 mb-2">No Cases Found</p>
              <p className="text-slate-500 mb-8 max-w-sm">You haven't added any legal cases yet. Start by creating a new case using the button above.</p>
            </div>
          )}
        </div>
      </main>

      {/* New Case Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative bg-white w-full max-w-xl rounded-[2rem] shadow-2xl overflow-hidden p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Register New Case</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-bold text-slate-700 ml-1">CNR Number</label>
                  <input 
                    required 
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all"
                    placeholder="MHA...XXXXX"
                    value={formData.caseNo}
                    onChange={(e) => setFormData({...formData, caseNo: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-slate-700 ml-1">Case Title</label>
                  <input 
                    required 
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all"
                    placeholder="State vs Party"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-bold text-slate-700 ml-1">Parties (Comma separated)</label>
                <input 
                  required 
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all"
                  placeholder="Party A, Party B"
                  value={formData.parties}
                  onChange={(e) => setFormData({...formData, parties: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-bold text-slate-700 ml-1">Court Name</label>
                  <input 
                    required 
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all"
                    placeholder="District Court"
                    value={formData.court}
                    onChange={(e) => setFormData({...formData, court: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-slate-700 ml-1">Category</label>
                  <select 
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                  >
                    <option>Civil</option>
                    <option>Criminal</option>
                    <option>Family</option>
                    <option>Property</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3.5 rounded-xl border border-slate-200 font-bold text-slate-500 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-3.5 rounded-xl bg-primary-600 text-white font-bold hover:bg-primary-700 shadow-lg shadow-primary-600/20"
                >
                  Register Case
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CaseDashboard;
