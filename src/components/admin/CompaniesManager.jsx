
import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Loader2, 
  Building2, 
  Search,
  ExternalLink,
  MoreHorizontal
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import CompanyModal from './CompanyModal';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const CompaniesManager = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const { toast } = useToast();

  const fetchCompanies = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('companies')
        .select('*')
        .order('order_position', { ascending: true });

      if (error) throw error;
      setCompanies(data || []);
    } catch (error) {
      console.error('Error fetching companies:', error);
      toast({ 
        title: "Error", 
        description: "Failed to load companies. Please try again.", 
        variant: "destructive" 
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const handleCreate = () => {
    setSelectedCompany(null);
    setIsModalOpen(true);
  };

  const handleEdit = (company) => {
    setSelectedCompany(company);
    setIsModalOpen(true);
  };

  const handleDelete = async (company) => {
    if (!confirm(`Are you sure you want to delete "${company.name_en}"?`)) return;

    try {
      const { error } = await supabase.from('companies').delete().eq('id', company.id);
      if (error) throw error;
      
      toast({ title: "Success", description: "Company deleted successfully.", className: "bg-green-600 text-white" });
      fetchCompanies();
    } catch (error) {
      console.error('Error deleting company:', error);
      toast({ title: "Error", description: "Failed to delete company.", variant: "destructive" });
    }
  };

  const filteredCompanies = companies.filter(c => 
    c.name_en?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.name_ka?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h2 className="text-2xl font-bold text-slate-900">Companies</h2>
           <p className="text-slate-500">Manage portfolio companies and their details.</p>
        </div>
        <Button onClick={handleCreate} className="bg-blue-600 hover:bg-blue-700 text-white">
          <Plus className="mr-2 h-4 w-4" /> Add Company
        </Button>
      </div>

      <div className="flex bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Search companies..." 
            className="pl-9 bg-slate-50 border-slate-200" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="grid grid-cols-12 gap-4 p-4 border-b bg-slate-50 font-semibold text-xs uppercase text-slate-500 tracking-wider">
          <div className="col-span-1 hidden md:block">Logo</div>
          <div className="col-span-10 md:col-span-4">Name</div>
          <div className="col-span-3 hidden md:block">Industry</div>
          <div className="col-span-2 hidden md:block">Founded</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>
        
        {loading ? (
          <div className="p-12 flex justify-center"><Loader2 className="h-8 w-8 animate-spin text-blue-500" /></div>
        ) : filteredCompanies.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center gap-3">
             <div className="bg-slate-100 p-4 rounded-full"><Building2 className="h-8 w-8 text-slate-400" /></div>
             <p className="text-slate-500 font-medium">No companies found.</p>
             <Button variant="outline" onClick={fetchCompanies}>Refresh</Button>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredCompanies.map((item) => (
              <div key={item.id} className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-slate-50 transition-colors">
                <div className="col-span-1 hidden md:block">
                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 p-1 flex items-center justify-center overflow-hidden">
                    {item.logo_url ? (
                      <img src={item.logo_url} alt="" className="w-full h-full object-contain" />
                    ) : (
                      <Building2 className="w-5 h-5 text-slate-300" />
                    )}
                  </div>
                </div>
                <div className="col-span-10 md:col-span-4">
                  <div className="font-semibold text-slate-900">{item.name_en}</div>
                  <div className="text-xs text-slate-500">{item.name_ka}</div>
                  <div className="md:hidden mt-1">
                     <Badge variant="outline" className="text-[10px]">{item.industry}</Badge>
                  </div>
                </div>
                <div className="col-span-3 hidden md:block text-sm text-slate-600">
                  {item.industry}
                </div>
                <div className="col-span-2 hidden md:block text-sm text-slate-600">
                  {item.founded_year}
                </div>
                <div className="col-span-2 flex justify-end">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem onClick={() => handleEdit(item)}>
                        <Edit className="mr-2 h-4 w-4" /> Edit
                      </DropdownMenuItem>
                      {item.website && (
                         <DropdownMenuItem onClick={() => window.open(item.website, '_blank')}>
                           <ExternalLink className="mr-2 h-4 w-4" /> Visit Website
                         </DropdownMenuItem>
                      )}
                      <DropdownMenuItem className="text-red-600 focus:text-red-600" onClick={() => handleDelete(item)}>
                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <CompanyModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        company={selectedCompany}
        onCompanySaved={fetchCompanies}
      />
    </div>
  );
};

export default CompaniesManager;
