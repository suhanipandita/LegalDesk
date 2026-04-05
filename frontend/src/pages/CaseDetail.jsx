import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux';
import { syncCase } from '../store/caseSlice';
import { 
  Scale, ArrowLeft, Calendar, User, FileText, Upload, RefreshCw, 
  ExternalLink, CheckCircle2, AlertCircle, Clock, Hash, MapPin, 
  ChevronRight, Download, Trash2, Loader2, DownloadCloud
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

const CaseDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [caseData, setCaseData] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadFile, setUploadFile] = useState(null);
  const [isSyncing, setIsSyncing] = useState(false);

  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    fetchCaseDetails();
    fetchDocuments();
  }, [id]);

  const fetchCaseDetails = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const res = await axios.get(`http://localhost:5000/api/cases/${id}`, config);
      setCaseData(res.data);
      setIsLoading(false);
    } catch (err) {
      console.error(err);
      setIsLoading(false);
    }
  };

  const fetchDocuments = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const res = await axios.get(`http://localhost:5000/api/documents/case/${id}`, config);
      setDocuments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSync = async () => {
    setIsSyncing(true);
    await dispatch(syncCase(id));
    fetchCaseDetails();
    setIsSyncing(false);
  };

  const handleFileUpload = async (e) => {
    e.preventDefault();
    if (!uploadFile) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', uploadFile);
    formData.append('title', uploadTitle || uploadFile.name);
    formData.append('type', 'other');

    try {
      const config = { 
        headers: { 
          Authorization: `Bearer ${user.token}`,
          'Content-Type': 'multipart/form-data'
        } 
      };
      await axios.post(`http://localhost:5000/api/documents/upload/${id}`, formData, config);
      setUploadTitle('');
      setUploadFile(null);
      fetchDocuments();
      setIsUploading(false);
    } catch (err) {
      console.error(err);
      setIsUploading(false);
    }
  };

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <Loader2 className="h-10 w-10 animate-spin text-primary-600" />
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-4">
            <Link to="/dashboard" className="flex items-center gap-2 text-sm font-bold text-primary-600 hover:text-primary-700 transition-all">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Link>
            <div className="flex items-center gap-4">
              <div className="bg-primary-50 p-4 rounded-2xl">
                <Scale className="h-8 w-8 text-primary-600" />
              </div>
              <div>
                <h1 className="text-3xl font-black text-slate-900">{caseData.title}</h1>
                <div className="flex items-center gap-4 text-sm mt-1">
                  <span className="flex items-center gap-1.5 text-slate-500 font-medium">
                    <Hash className="h-3.5 w-3.5" /> {caseData.caseNo}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                    caseData.status === 'hearing' ? 'bg-amber-100 text-amber-700' : 
                    caseData.status === 'disposed' ? 'bg-green-100 text-green-700' : 'bg-primary-100 text-primary-700'
                  }`}>
                    {caseData.status}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <button 
                onClick={handleSync}
                disabled={isSyncing}
                className="flex items-center gap-2 px-6 py-4 rounded-2xl bg-white border border-slate-200 font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm disabled:opacity-50"
             >
                <RefreshCw className={`h-5 w-5 ${isSyncing ? 'animate-spin' : ''}`} />
                eCourt Sync
             </button>
             <button className="flex items-center gap-2 px-6 py-4 rounded-2xl bg-primary-600 text-white font-bold hover:bg-primary-700 transition-all shadow-xl shadow-primary-600/20">
                <CheckCircle2 className="h-5 w-5" />
                Close Matter
             </button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-3 gap-8">
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Overview Card */}
          <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6 border-b border-slate-100 pb-4">Matter Information</h2>
            <div className="grid md:grid-cols-2 gap-8">
               <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-xl bg-slate-50 flex items-center justify-center shrink-0">
                    <MapPin className="h-6 w-6 text-slate-400" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Court Authority</p>
                    <p className="text-lg font-bold text-slate-900">{caseData.court}</p>
                  </div>
               </div>
               <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-xl bg-slate-50 flex items-center justify-center shrink-0">
                    <Clock className="h-6 w-6 text-slate-400" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Estimated Lifespan</p>
                    <p className="text-lg font-bold text-slate-900">14-20 Months</p>
                  </div>
               </div>
               <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-xl bg-slate-50 flex items-center justify-center shrink-0">
                    <User className="h-6 w-6 text-slate-400" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Client Details</p>
                    <p className="text-lg font-bold text-slate-900">{caseData.client?.name || 'Unassigned'}</p>
                  </div>
               </div>
               <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-xl bg-slate-50 flex items-center justify-center shrink-0">
                    <FileText className="h-6 w-6 text-slate-400" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Last Status Update</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                      <p className="text-lg font-bold text-slate-900 capitalize">{caseData.status}</p>
                    </div>
                  </div>
               </div>
            </div>
            
            <div className="mt-10 p-6 bg-slate-50 rounded-2xl border border-slate-100">
               <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-3">
                 <FileText className="h-5 w-5 text-primary-600" />
                 Case Summary
               </h3>
               <p className="text-slate-600 leading-relaxed">
                 {caseData.description || 'No detailed case summary available. AI can generate one using the documents in the vault.'}
               </p>
            </div>
          </div>

          {/* Hearing Timeline */}
          <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm p-8">
             <div className="flex justify-between items-center mb-8">
               <h2 className="text-xl font-bold text-slate-900">Hearing Timeline</h2>
               <button className="text-primary-600 font-bold hover:underline">View All Schedule</button>
             </div>
             
             <div className="space-y-6">
                {caseData.nextHearingDate && (
                  <div className="relative pl-8 before:absolute before:left-0 before:top-4 before:bottom-0 before:w-px before:bg-primary-200">
                    <div className="absolute left-[-6px] top-4 h-3 w-3 rounded-full bg-primary-600 border-4 border-white shadow-[0_0_0_4px_rgba(37,99,235,0.1)]" />
                    <div className="bg-primary-50 p-6 rounded-2xl border border-primary-100">
                       <div className="flex justify-between items-start mb-2">
                         <h4 className="font-bold text-primary-900">Next Hearing (Automated Update)</h4>
                         <span className="text-xs font-bold text-primary-600 bg-white px-2 py-1 rounded-md border border-primary-100 uppercase tracking-tighter">Upcoming</span>
                       </div>
                       <div className="flex items-center gap-3 text-primary-700">
                          <Calendar className="h-5 w-5" />
                          <span className="text-lg font-black">{new Date(caseData.nextHearingDate).toLocaleDateString()}</span>
                       </div>
                    </div>
                  </div>
                )}
                
                {/* Historical records */}
                <div className="relative pl-8 pb-4 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-px before:bg-slate-100">
                   <div className="absolute left-[-4px] top-0 h-2 w-2 rounded-full bg-slate-300" />
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">04 April 2024</p>
                   <p className="text-sm font-semibold text-slate-600">Case Registered in System</p>
                </div>
             </div>
          </div>
        </div>

        {/* Right Column: Vault */}
        <div className="space-y-8">
           <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-8 bg-slate-50 border-b border-slate-200">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <FileText className="h-6 w-6 text-primary-600" />
                    Document Vault
                  </h2>
                  <span className="bg-white px-3 py-1 rounded-full text-xs font-bold text-slate-500 border border-slate-200 shadow-sm">{documents.length} Files</span>
                </div>
                
                <form onSubmit={handleFileUpload} className="space-y-4">
                   <div className="relative group">
                      <input 
                        type="file" 
                        id="caseFile" 
                        className="hidden" 
                        onChange={(e) => setUploadFile(e.target.files[0])}
                      />
                      <label 
                        htmlFor="caseFile"
                        className="w-full flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-200 rounded-2xl hover:border-primary-500 hover:bg-white transition-all cursor-pointer group"
                      >
                         <Upload className="h-8 w-8 text-slate-400 group-hover:text-primary-600 mb-3" />
                         <p className="text-sm font-bold text-slate-600 group-hover:text-primary-600">{uploadFile ? uploadFile.name : 'Choose Matter File'}</p>
                         <p className="text-xs text-slate-400 mt-1 uppercase tracking-tighter">PDF, DOC, PNG up to 10MB</p>
                      </label>
                   </div>
                   {uploadFile && (
                     <div className="animate-in fade-in slide-in-from-top-4">
                        <input 
                          type="text" 
                          placeholder="Document Title (e.g., Contract Draft #1)"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-medium text-sm mb-4"
                          value={uploadTitle}
                          onChange={(e) => setUploadTitle(e.target.value)}
                        />
                        <button 
                          type="submit" 
                          disabled={isUploading}
                          className="w-full py-4 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold transition-all shadow-lg shadow-primary-600/20 disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                          {isUploading ? <Loader2 className="h-5 w-5 animate-spin" /> : <DownloadCloud className="h-5 w-5" />}
                          Confirm Upload
                        </button>
                     </div>
                   )}
                </form>
              </div>

              <div className="p-4 space-y-3">
                 {documents.map((doc) => (
                   <div key={doc._id} className="p-4 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all group">
                      <div className="flex items-start justify-between">
                         <div className="flex gap-3">
                            <div className="bg-slate-100 p-2.5 rounded-lg">
                               <FileText className="h-5 w-5 text-slate-500" />
                            </div>
                            <div>
                               <p className="font-bold text-slate-900 group-hover:text-primary-600 transition-colors truncate max-w-[140px]">{doc.title}</p>
                               <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black mt-0.5">{doc.type}</p>
                            </div>
                         </div>
                         <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <a href={doc.url} target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-primary-600 transition-colors">
                               <ExternalLink className="h-4 w-4" />
                            </a>
                            <button className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-red-600 transition-colors">
                               <Trash2 className="h-4 w-4" />
                            </button>
                         </div>
                      </div>
                      <div className="flex justify-between items-center mt-3 pt-3 border-t border-slate-50">
                         <span className="text-[10px] font-bold text-slate-400">By {doc.uploadedBy?.name || 'Me'}</span>
                         <span className="text-[10px] font-bold text-slate-400">{new Date(doc.createdAt).toLocaleDateString()}</span>
                      </div>
                   </div>
                 ))}
                 
                 {documents.length === 0 && (
                   <div className="p-10 text-center">
                      <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">No Documentation</p>
                   </div>
                 )}
              </div>
           </div>
           
           <div className="bg-primary-600 rounded-[2rem] p-8 text-white relative overflow-hidden group">
              <Scale className="absolute -bottom-4 -right-4 h-32 w-32 text-primary-500/50 -rotate-12 group-hover:scale-110 transition-transform duration-700" />
              <h3 className="text-xl font-bold mb-2">AI Summary Pending</h3>
              <p className="text-primary-100 text-sm leading-relaxed mb-6">Need a 30-second summary of this case and all its filings? Upload documents to enable AI analysis in Phase 3.</p>
              <button className="w-full py-4 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 font-bold transition-all text-sm">
                 Enable Digital Analysis
              </button>
           </div>
        </div>
      </main>
    </div>
  );
};

export default CaseDetail;
