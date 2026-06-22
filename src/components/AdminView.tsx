import React, { useState, useEffect } from 'react';
import { Package, Eye, ShoppingCart, Search, Trash2, Edit, Plus, Image as ImageIcon, HelpCircle, AlertTriangle, CheckCircle, X, LogOut } from 'lucide-react';
import { Vehicle } from '../types';
import { saveVehicle, deleteVehicle } from '../lib/firebase';

interface AdminViewProps {
  vehicles: Vehicle[];
  setVehicles: React.Dispatch<React.SetStateAction<Vehicle[]>>;
  setSelectedVehicleId: (id: string) => void;
  setView: (view: 'home' | 'inventory' | 'detail' | 'admin') => void;
  onLogout?: () => void;
}

const DEFAULT_IMAGES = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC9CzQtfySrUjT51OaLk8itc6l2w_-HNF3N7oqZQiycmPflnh93O8dH8y5oQ5liGsYO_Ac14oNbAKsuLq7uTttLL-VyoXV5-45dZ10ky5PyPsNkaAXrt0D_tCNyS9Z1P1x4yfmEFCDsyNEwih8qBmYZYlNmmGpybFcuafTrqgoQbdZcvnC1JN8IHmO8HEmueJuPbfwNdoHS5aGSVqP4NXm68LTjnwH4zH6ejw3UA-SRHkMhs69lgxKtaCz0OlFy1puZdXMeU8UxnMQ-',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAD2G-qng7umvlvclP0Z9uXnJNQ6qFRw12zQk23q8BwmP9umBhfmHaOMsmV9WUu-abDsY4QQAI32Yu9XHdu9Bl3lHSdiGDsog48QrTYqMsN2UmzdOTf7dNKR6eE9Pi51YGQ6b9dMzGrZX7nilNQg9cPY23KVGxvdrv0-e9Ee6mi0rrM5W9IyCNl9z1FkJ-zw69sUytt8F-aYiWy2mKkiRrJfhP8S0TaFid1dDyd1e92X4Y5VvRGWaVQudveAdhg2supntWL_zNLKawp',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCyOJ-LXCIJCvHgeMapgFAVue68Lbwr82QcrsDiktWdHeYq0-aJAl-OmCsNMkfJpgHA2yNIHoooAvAdK2v3hUwnRTLF7C2g32MkB64AJS7FPW1w5PhMcoSmy81C8rOca8_Q-fqNEyiSHWvgYbGQ8sIcecOgjPnBH6APoz0WihiWcwvV1pRsnW8wT4YkR9pBVP-00tLrInritGaj3Swk5CZ-y-dWppu29qJMcFAx9s7etCwFkigh43_y-xNb3kY6gm1v0sSN1Gxi2b9d',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC98ckW4Bklczz4rsplW7S1zNu_vsf5cZvBp7A7MPTOuCQDBvnyoSPsJQeUEsSNyEO9184h1mExNTvDcF0mG1XjX_xUKAwxvSD1WMJXA17srYz-Hyp0_4IXD1ymi6nJglI0dZtlAM-LD789U1xaMDCh0Si5ChuV318-9WQ_2x4GVjm-PIV3KSy6NUwNiIZ0zojh_MNHtEEvshzdbE82cOL7FbK6msoMiaO6mnAkeTZMb1yLd55dbjAV1gJMJrPUHhpYsUdA0E5U8XUo',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDubjOlnsXaaD194OgNZX7lPYwu0A9aIRJuhTEo4NdOD8LnezM2lY7M-UryeY99z7hSfD2B08xmkKci0VbX9jn2-ZsckgmhGt2S8GeyYetCGORmPVvQrGlju_7-2giKvIXkRQRhUdRiZTVL0JJ_GaBDxbcFxvTVgnxtWBv4IwLL7w7G4jigpEidtcI59TaxRohc_oTVTHEybXQa7SxhohYgzf-11RuRg7Kwe6otCsChv16y2S38Jb5aaT1DjAoIpScFXXLuTIIDi7hw',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCwobiARcbG87pXeo7OnOJWhZ4sp8hfbPp1uFKiggPsa3FjN9DLmlA6zGOR6QaJNYLyQDYku7f6Ro7jCfpawjcZgG16iZPB3HNfkSK0hYtcz9nayIhKAXyn7l1QidjH7f9whWWafQ5-Eg5-0Domd5mwc4ESKkN_VzavOvmTeNOI4673a91HLSR1n1_aY1D7NJd5PzIsegsMhegBS8jrcFLSZ-U6Tiar800FgwjhKFPTmHHAl72DPk5GPzQbWSP9Tv5mCDHW0ahxHfl-'
];

export default function AdminView({ vehicles, setVehicles, setSelectedVehicleId, setView, onLogout }: AdminViewProps) {
  // Query search on active listings
  const [adminSearch, setAdminSearch] = useState('');

  // State for custom delete confirmation
  const [confirmDelete, setConfirmDelete] = useState<{
    show: boolean;
    vehicleId: string;
    vehicleName: string;
  }>({ show: false, vehicleId: '', vehicleName: '' });

  // State for toast notifications
  const [toast, setToast] = useState<{
    show: boolean;
    message: string;
    type: 'success' | 'info' | 'error';
  }>({ show: false, message: '', type: 'success' });

  // Display custom toast function
  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ show: true, message, type });
    // Quick auto-hide
    const timer = setTimeout(() => {
      setToast(prev => {
        if (prev.message === message) {
          return { ...prev, show: false };
        }
        return prev;
      });
    }, 4000);
    return () => clearTimeout(timer);
  };

  // Editing logic target
  const [editingVehicleId, setEditingVehicleId] = useState<string | null>(null);

  // Dynamic realistic views calculation (instead of hardcoded 45.2K)
  const totalViews = React.useMemo(() => {
    const baseViews = vehicles.reduce((sum, v) => {
      const seed = (v.price % 83) + (v.year % 7) * 45;
      const baseVal = v.km ? Math.floor(v.km * 0.18 + seed) : (1800 + seed);
      return sum + baseVal;
    }, 4520);
    return baseViews;
  }, [vehicles]);

  // Form parameters
  const [formName, setFormName] = useState('');
  const [formBrand, setFormBrand] = useState('Nissan');
  const [formModel, setFormModel] = useState('');
  const [formYear, setFormYear] = useState('2024');
  const [formPrice, setFormPrice] = useState('');
  const [formCategory, setFormCategory] = useState<'Carro' | 'Moto'>('Carro');
  const [formType, setFormType] = useState('Tuning'); // 'JDM', 'Superbike', 'Tuning', 'Legend', 'Rally'
  const [formEngine, setFormEngine] = useState('');
  const [formTransmission, setFormTransmission] = useState<'Manual' | 'Automático'>('Manual');
  const [formDescription, setFormDescription] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formGallery, setFormGallery] = useState<string[]>([]);
  const [galleryInput, setGalleryInput] = useState('');
  const [formBulletsText, setFormBulletsText] = useState('Pistões e bielas esportivas\nSuspensão regulada\nBancos Recaro Confort');
  const [formTagsText, setFormTagsText] = useState('TURBO, STREET, SPEC');
  const [formPower, setFormPower] = useState('450 HP');
  const [formTorque, setFormTorque] = useState('510 NM');
  const [formZeroHundred, setFormZeroHundred] = useState('3.8s');
  const [formTopSpeed, setFormTopSpeed] = useState('290 km/h');
  const [formWeight, setFormWeight] = useState('1,480 kg');
  const [formTraction, setFormTraction] = useState('RWD');
  const [formCity, setFormCity] = useState('São Paulo');
  const [formContactPhone, setFormContactPhone] = useState('');
  const [formContactName, setFormContactName] = useState('');
  const [formContactEmail, setFormContactEmail] = useState('');
  const [formIsSold, setFormIsSold] = useState(false);

  // Filter listings based on input
  const displayListings = vehicles.filter(v => 
    v.name.toLowerCase().includes(adminSearch.toLowerCase()) ||
    v.brand.toLowerCase().includes(adminSearch.toLowerCase()) ||
    v.type.toLowerCase().includes(adminSearch.toLowerCase())
  );

  // Delete matching vehicle
  const handleDeleteListing = (id: string, name: string) => {
    setConfirmDelete({ show: true, vehicleId: id, vehicleName: name });
  };

  const handleConfirmDelete = async () => {
    const { vehicleId, vehicleName } = confirmDelete;
    try {
      await deleteVehicle(vehicleId);
      setVehicles(prev => prev.filter(v => v.id !== vehicleId));
      showToast(`Veículo "${vehicleName}" excluído com sucesso!`, 'success');
    } catch (err) {
      console.error(err);
      showToast('Erro ao excluir o veículo do banco de dados na nuvem.', 'error');
    }
    setConfirmDelete({ show: false, vehicleId: '', vehicleName: '' });
  };

  // Launch editing form with pre-filled properties
  const handleStartEdit = (v: Vehicle) => {
    setEditingVehicleId(v.id);
    setFormName(v.name);
    setFormBrand(v.brand);
    setFormModel(v.model);
    setFormYear(v.year.toString());
    setFormPrice(v.price.toString());
    setFormCategory(v.category);
    setFormType(v.type);
    setFormEngine(v.engine);
    setFormTransmission(v.transmission);
    setFormDescription(v.description);
    setFormImage(v.image);
    setFormGallery(v.gallery || []);
    setFormBulletsText(v.bullets?.join('\n') || '');
    setFormTagsText(v.tags?.join(', ') || '');
    setFormPower(v.specs.power || '');
    setFormTorque(v.specs.torque || '');
    setFormZeroHundred(v.specs.zeroToHundred || '');
    setFormTopSpeed(v.specs.topSpeed || '');
    setFormWeight(v.specs.weight || '');
    setFormTraction(v.specs.traction || '');
    setFormCity(v.city || 'São Paulo');
    setFormContactPhone(v.contactPhone || '');
    setFormContactName(v.contactName || '');
    setFormContactEmail(v.contactEmail || '');
    setFormIsSold(!!v.isSold);

    // Scroll smoothly to form section
    document.getElementById('admin-form-container')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Safe random cover image selection
  const handleAssignRandomImage = () => {
    const randomUrl = DEFAULT_IMAGES[Math.floor(Math.random() * DEFAULT_IMAGES.length)];
    setFormImage(randomUrl);
  };

  // Clears out form inputs
  const clearForm = () => {
    setEditingVehicleId(null);
    setFormName('');
    setFormBrand('Nissan');
    setFormModel('');
    setFormYear('2024');
    setFormPrice('');
    setFormCategory('Carro');
    setFormType('Tuning');
    setFormEngine('');
    setFormTransmission('Manual');
    setFormDescription('');
    setFormImage('');
    setFormGallery([]);
    setGalleryInput('');
    setFormBulletsText('Pistões e bielas esportivas\nSuspensão regulada\nBancos Recaro Confort');
    setFormTagsText('TURBO, STREET, SPEC');
    setFormPower('450 HP');
    setFormTorque('510 NM');
    setFormZeroHundred('3.8s');
    setFormTopSpeed('290 km/h');
    setFormWeight('1,480 kg');
    setFormTraction('RWD');
    setFormCity('São Paulo');
    setFormContactPhone('');
    setFormContactName('');
    setFormContactEmail('');
    setFormIsSold(false);
  };

  const handlePublishVehicle = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formName || !formPrice) {
      showToast('Favor preencher o Nome do Modelo e Preço.', 'error');
      return;
    }

    const priceNum = parseFloat(formPrice);
    if (isNaN(priceNum)) {
      showToast('Por favor, informe um preço numérico válido.', 'error');
      return;
    }

    const assignedImage = formImage || DEFAULT_IMAGES[0];
    const bulletsList = formBulletsText.split('\n').filter(b => b.trim());
    const tagsList = formTagsText.split(',').map(t => t.trim()).filter(t => t);

    if (editingVehicleId) {
      // Edit mode: update existing entry
      const existing = vehicles.find(v => v.id === editingVehicleId);
      const updatedVehicle: Vehicle = {
        id: editingVehicleId,
        name: formName.toUpperCase(),
        brand: formBrand,
        model: formModel || formName,
        year: parseInt(formYear) || 2024,
        price: priceNum,
        category: formCategory,
        type: formType,
        engine: formEngine || 'Preparado',
        transmission: formTransmission,
        description: formDescription || 'Nenhuma descrição adicional fornecida.',
        image: assignedImage,
        gallery: formGallery,
        bullets: bulletsList,
        tags: tagsList,
        km: existing?.km || 12000,
        city: formCity || 'São Paulo',
        contactPhone: formContactPhone,
        contactName: formContactName,
        contactEmail: formContactEmail,
        isSold: formIsSold,
        specs: {
          power: formPower,
          torque: formTorque,
          zeroToHundred: formZeroHundred,
          topSpeed: formTopSpeed,
          weight: formWeight,
          traction: formTraction,
          zeroToTwoHundred: '8.8s'
        }
      };

      try {
        await saveVehicle(updatedVehicle);
        setVehicles(prev => prev.map(v => v.id === editingVehicleId ? updatedVehicle : v));
        showToast('Anúncio atualizado com sucesso na Geral Cars!', 'success');
      } catch (err) {
        console.error(err);
        showToast('Erro ao atualizar anúncio no banco de dados na nuvem.', 'error');
      }
    } else {
      // Create mode: add new item to vehicles
      const newVehicle: Vehicle = {
        id: `custom-car-${Date.now()}`,
        name: formName.toUpperCase(),
        brand: formBrand,
        model: formModel || formName,
        year: parseInt(formYear) || 2024,
        price: priceNum,
        category: formCategory,
        type: formType,
        engine: formEngine || 'Preparado',
        transmission: formTransmission,
        description: formDescription || 'Veículo modificado pronto para asfalto com especificações insanas.',
        image: assignedImage,
        gallery: formGallery,
        bullets: bulletsList,
        tags: tagsList,
        statusBadge: 'NOVO',
        km: 12000,
        city: formCity || 'São Paulo',
        contactPhone: formContactPhone,
        contactName: formContactName,
        contactEmail: formContactEmail,
        specs: {
          power: formPower,
          torque: formTorque,
          zeroToHundred: formZeroHundred,
          topSpeed: formTopSpeed,
          weight: formWeight,
          traction: formTraction,
          zeroToTwoHundred: '8.8s'
        }
      };

      try {
        await saveVehicle(newVehicle);
        setVehicles(prev => [newVehicle, ...prev]);
        showToast('Novo anúncio premium publicado com sucesso na Geral Cars!', 'success');
      } catch (err) {
        console.error(err);
        showToast('Erro ao salvar novo anúncio no banco de dados na nuvem.', 'error');
      }
    }

    clearForm();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-neutral-950 text-white min-h-screen font-sans pb-32">
      
      {/* Sidebar Rail (Layout side drawer mockup matched to screen 5 for desktop) */}
      <div className="flex">
        
        {/* Left Side Rail Navigation Panel - Desktop Only */}
        <aside className="hidden lg:flex flex-col w-72 h-[calc(100vh-72px)] bg-neutral-950 p-6 border-r border-neutral-900 sticky top-[72px]">
          <h2 className="font-display font-black italic text-brand-cyan tracking-wider text-lg uppercase mb-8">
            GERAL TUNING
          </h2>
          <nav className="space-y-2.5 flex-grow">
            <button 
              onClick={() => setView('inventory')} 
              className="w-full flex items-center gap-4 p-4 text-neutral-400 hover:text-white hover:bg-neutral-900/60 rounded-lg text-left font-mono text-xs uppercase tracking-widest cursor-pointer"
            >
              <Plus className="w-5 h-5 text-brand-orange" />
              <span>Ver Estoque</span>
            </button>
            <button 
              className="w-full flex items-center gap-4 p-4 bg-brand-cyan/10 border-l-4 border-brand-cyan text-brand-cyan shadow-[0_0_15px_rgba(0,251,251,0.1)] rounded text-left font-mono text-xs uppercase tracking-widest cursor-pointer"
            >
              <Package className="w-5 h-5" />
              <span>Gerenciar Ativos</span>
            </button>
          </nav>

          {onLogout && (
            <button 
              onClick={onLogout}
              className="w-full mt-auto flex items-center gap-4 p-4 border border-brand-red/35 bg-brand-red/10 text-brand-red hover:bg-brand-red/20 rounded-lg text-left font-mono text-xs uppercase tracking-widest cursor-pointer transition-all active:scale-95"
            >
              <LogOut className="w-5 h-5" />
              <span>Sair do Painel</span>
            </button>
          )}
        </aside>

        {/* Right main area columns */}
        <div className="flex-1 p-4 md:p-12 space-y-12">
          
          {/* Mobile-friendly Admin Header */}
          <div className="flex justify-between items-center lg:hidden border-b border-neutral-900 pb-4">
            <div>
              <h2 className="font-display font-black text-lg italic text-brand-cyan tracking-wider uppercase">
                PAINEL DE ANÚNCIOS
              </h2>
              <p className="text-[10px] text-neutral-500 font-sans mt-0.5">Acesso administrativo restrito</p>
            </div>
            {onLogout && (
              <button 
                onClick={onLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 border border-brand-red/30 rounded bg-brand-red/10 hover:bg-brand-red/20 text-brand-red font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Sair</span>
              </button>
            )}
          </div>
          
          {/* Table / Form Layout Columns */}
          <div className="grid grid-cols-1 xl:grid-cols-5 gap-8 items-start">
            
            {/* Left listings catalog selector table */}
            <section className="xl:col-span-3 space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                <h2 className="font-display text-xl font-extrabold italic uppercase border-l-4 border-brand-orange pl-4">
                  Listagens Ativas ({vehicles.length})
                </h2>
                <div className="flex items-center bg-neutral-900 border border-neutral-800 px-4 py-2 rounded-lg gap-2 text-sm max-w-sm w-full">
                  <Search className="w-4.5 h-4.5 text-neutral-500" />
                  <input 
                    value={adminSearch}
                    onChange={(e) => setAdminSearch(e.target.value)}
                    placeholder="Filtrar listings..."
                    type="text"
                    className="bg-transparent border-none focus:outline-none w-full text-white text-xs"
                  />
                </div>
              </div>

              {/* Active Listings Grid layout list */}
              <div className="space-y-4">
                {displayListings.map(v => (
                  <div 
                    key={v.id}
                    className="bg-neutral-900 border border-neutral-850/60 p-4 rounded-xl flex flex-col sm:flex-row items-center gap-5 transition-all hover:border-brand-cyan/20 group"
                  >
                    {/* Tiny cover image */}
                    <div className="w-full sm:w-36 h-24 bg-neutral-950 rounded-lg overflow-hidden border border-neutral-800 flex-shrink-0">
                      <img alt={v.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" src={v.image} />
                    </div>

                    {/* Listing basic parameters */}
                    <div className="flex-grow text-center sm:text-left">
                      <div className="flex flex-wrap justify-center sm:justify-start items-center gap-2.5 mb-1">
                        <span className="font-display text-base font-black italic tracking-wide text-white">
                          {v.name}
                        </span>
                        <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 border border-brand-cyan/20 bg-brand-cyan/10 text-brand-cyan">
                          {v.type}
                        </span>
                      </div>
                      <p className="font-mono text-xs text-neutral-500 mb-2">
                        {v.brand} {v.model} • {v.year}
                      </p>
                      <div className="flex justify-center sm:justify-start gap-4 text-xs font-mono text-neutral-400">
                        <span>{v.specs?.power || '400 HP'}</span>
                        <span>•</span>
                        <span className="text-brand-orange font-bold">R$ {v.price.toLocaleString('pt-BR')}</span>
                      </div>
                    </div>

                    {/* Controls Actions */}
                    <div className="flex justify-end gap-2.5 w-full sm:w-auto pt-3 sm:pt-0 border-t border-neutral-850 sm:border-0">
                      <button 
                        onClick={() => handleStartEdit(v)}
                        className="flex-grow sm:flex-none border border-neutral-700 hover:border-brand-cyan hover:text-brand-cyan px-4.5 py-2.5 rounded font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                        title="Modificar anúncio"
                      >
                        Editar
                      </button>
                      <button 
                        onClick={() => handleDeleteListing(v.id, v.name)}
                        className="flex-grow sm:flex-none border border-red-500/10 hover:border-brand-red bg-brand-red/5 hover:bg-brand-red text-neutral-200 px-4.5 py-2.5 rounded font-mono text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer"
                        title="Excluir do sistema"
                      >
                        Excluir
                      </button>
                    </div>

                  </div>
                ))}
              </div>

            </section>

            {/* Right creation / edition form panel */}
            <section id="admin-form-container" className="xl:col-span-2">
              
              <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 sm:p-8 relative shadow-2xl overflow-hidden space-y-6">
                <div className="carbon-pattern absolute inset-0 opacity-[0.04] pointer-events-none" />
                
                {/* Form header panel */}
                <div className="relative z-10 border-b border-neutral-800 pb-5 mb-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-brand-cyan/15 rounded-lg border border-brand-cyan/35 text-brand-cyan shadow-[0_0_15px_rgba(0,251,251,0.15)] animate-pulse">
                      <Plus className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[9px] font-bold uppercase tracking-widest bg-brand-orange/20 text-brand-orange px-2 py-0.5 rounded">
                        PAINEL COMPLETO
                      </span>
                      <h2 className="font-display text-2xl font-black uppercase italic text-white tracking-wide mt-1 flex items-center gap-2">
                        {editingVehicleId ? '✏️ Editar Anúncio' : '💥 Novo Registro'}
                      </h2>
                    </div>
                  </div>
                  <p className="text-xs text-neutral-400 font-sans mt-3 leading-relaxed">
                    Insira as informações mecânicas, dados estéticos, fotos adicionais e informações de contato direta no veículo. Layout otimizado para o seu computador.
                  </p>
                </div>

                <form onSubmit={handlePublishVehicle} className="relative z-10 space-y-6">
                  
                  {/* SEÇÃO 1: INFORMAÇÕES BÁSICAS DO ANÚNCIO */}
                  <div className="space-y-4 bg-neutral-950/40 p-4 sm:p-5 rounded-xl border border-neutral-850">
                    <div className="border-b border-neutral-900 pb-2 mb-2 flex items-center justify-between">
                      <h3 className="font-display text-xs font-extrabold uppercase italic text-brand-cyan tracking-wider flex items-center gap-1.5">
                        <span className="text-brand-orange">■</span> 1. Dados Principais do Veículo
                      </h3>
                      <span className="text-[9px] font-mono text-neutral-500 uppercase">Obrigatório</span>
                    </div>

                    {/* Name model */}
                    <div className="space-y-1.5">
                      <label className="font-sans text-xs font-semibold text-neutral-300 block">
                        Nome do Modelo <span className="text-brand-red font-bold">*</span>
                      </label>
                      <input 
                        required
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 focus:border-brand-cyan text-white text-sm p-3 rounded-lg focus:outline-none transition-colors uppercase font-mono tracking-wide"
                        placeholder="EX: NISSAN SKYLINE GT-R R34" 
                        type="text"
                      />
                      <p className="text-[10px] text-neutral-500 font-sans">Título em destaque que aparecerá no topo do anúncio.</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="font-sans text-xs font-semibold text-neutral-300 block">
                          Marca / Fabricante
                        </label>
                        <select
                          value={formBrand}
                          onChange={(e) => setFormBrand(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-800 focus:border-brand-cyan text-white text-sm p-3 rounded-lg focus:outline-none transition-colors cursor-pointer"
                        >
                          {['Nissan', 'Toyota', 'Honda', 'Mazda', 'Mitsubishi', 'Lamborghini', 'Ducati', 'Yamaha', 'BMW', 'Chevrolet'].map(b => (
                            <option key={b} value={b}>{b}</option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="font-sans text-xs font-semibold text-neutral-300 block">
                          Modelo Simples
                        </label>
                        <input 
                          value={formModel}
                          onChange={(e) => setFormModel(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-800 focus:border-brand-cyan text-white text-sm p-3 rounded-lg focus:outline-none transition-colors"
                          placeholder="EX: R34 V-Spec" 
                          type="text"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="font-sans text-xs font-semibold text-neutral-300 block">
                          Ano Fabricação / Modelo
                        </label>
                        <input 
                          value={formYear}
                          onChange={(e) => setFormYear(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-800 focus:border-brand-cyan text-white text-sm p-3 rounded-lg focus:outline-none transition-colors font-mono"
                          placeholder="EX: 1999" 
                          type="number"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="font-sans text-xs font-semibold text-neutral-300 block">
                          Preço de Venda (R$) <span className="text-brand-red font-bold">*</span>
                        </label>
                        <input 
                          required
                          value={formPrice}
                          onChange={(e) => setFormPrice(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-800 focus:border-brand-cyan text-brand-cyan text-sm p-3 rounded-lg focus:outline-none transition-colors font-mono font-bold"
                          placeholder="EX: 850000" 
                          type="number"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="font-sans text-xs font-semibold text-neutral-300 block">
                          Categoria Principal
                        </label>
                        <select
                          value={formCategory}
                          onChange={(e) => setFormCategory(e.target.value as 'Carro' | 'Moto')}
                          className="w-full bg-neutral-950 border border-neutral-800 focus:border-brand-cyan text-white text-sm p-3 rounded-lg focus:outline-none cursor-pointer"
                        >
                          <option value="Carro">Carro (Automóvel)</option>
                          <option value="Moto">Moto (Superbike)</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="font-sans text-xs font-semibold text-neutral-300 block">
                          Estilo ou Estilo de Tuning
                        </label>
                        <select
                          value={formType}
                          onChange={(e) => setFormType(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-800 focus:border-brand-cyan text-white text-sm p-3 rounded-lg focus:outline-none cursor-pointer"
                        >
                          <option value="JDM">JDM Spec (Japão Import)</option>
                          <option value="Tuning">Preparado / Modificado</option>
                          <option value="Superbike">Superbike de Corrida</option>
                          <option value="Legend">Lenda Mundial / Clássico</option>
                          <option value="Rally">Competidor Rally</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* SEÇÃO 2: MOTORIZAÇÃO E ESPECIFICAÇÕES DE PERFORMANCE */}
                  <div className="space-y-4 bg-neutral-950/40 p-4 sm:p-5 rounded-xl border border-neutral-850">
                    <div className="border-b border-neutral-900 pb-2 mb-2">
                      <h3 className="font-display text-xs font-extrabold uppercase italic text-brand-cyan tracking-wider flex items-center gap-1.5">
                        <span className="text-brand-orange">■</span> 2. Motorização & Performance
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="font-sans text-xs font-semibold text-neutral-300 block">
                          Motor / Bloco
                        </label>
                        <input 
                          value={formEngine}
                          onChange={(e) => setFormEngine(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-800 focus:border-brand-cyan text-white text-sm p-3 rounded-lg focus:outline-none"
                          placeholder="EX: RB26DETT Twin-Turbo" 
                          type="text"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="font-sans text-xs font-semibold text-neutral-300 block">
                          Tipo de Câmbio
                        </label>
                        <select
                          value={formTransmission}
                          onChange={(e) => setFormTransmission(e.target.value as 'Manual' | 'Automático')}
                          className="w-full bg-neutral-950 border border-neutral-800 focus:border-brand-cyan text-white text-sm p-3 rounded-lg focus:outline-none cursor-pointer"
                        >
                          <option value="Manual">Manual MT</option>
                          <option value="Automático">Automático AT</option>
                        </select>
                      </div>
                    </div>

                    {/* Grid de Performance Compacto de 6 campos */}
                    <div className="space-y-2">
                      <label className="font-sans text-xs font-semibold text-neutral-300 block">
                        Ficha Técnica Compacta (Valores do Grid)
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 border border-neutral-850 p-3.5 rounded-lg bg-neutral-950/80">
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono text-neutral-500 uppercase font-bold">Potência</label>
                          <input 
                            value={formPower} 
                            onChange={(e) => setFormPower(e.target.value)} 
                            className="w-full bg-neutral-950 border border-neutral-800 p-2 text-xs font-mono rounded text-white focus:outline-none focus:border-brand-cyan" 
                            placeholder="650 HP"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono text-neutral-500 uppercase font-bold">Torque</label>
                          <input 
                            value={formTorque} 
                            onChange={(e) => setFormTorque(e.target.value)} 
                            className="w-full bg-neutral-950 border border-neutral-800 p-2 text-xs font-mono rounded text-white focus:outline-none focus:border-brand-cyan" 
                            placeholder="72 kgfm"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono text-neutral-500 uppercase font-bold">0-100 km/h</label>
                          <input 
                            value={formZeroHundred} 
                            onChange={(e) => setFormZeroHundred(e.target.value)} 
                            className="w-full bg-neutral-950 border border-neutral-800 p-2 text-xs font-mono rounded text-white focus:outline-none focus:border-brand-cyan" 
                            placeholder="3.2 s"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono text-neutral-500 uppercase font-bold">Velocidade Máx</label>
                          <input 
                            value={formTopSpeed} 
                            onChange={(e) => setFormTopSpeed(e.target.value)} 
                            className="w-full bg-neutral-950 border border-neutral-800 p-2 text-xs font-mono rounded text-white focus:outline-none focus:border-brand-cyan" 
                            placeholder="320 km/h"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono text-neutral-500 uppercase font-bold">Peso</label>
                          <input 
                            value={formWeight} 
                            onChange={(e) => setFormWeight(e.target.value)} 
                            className="w-full bg-neutral-950 border border-neutral-800 p-2 text-xs font-mono rounded text-white focus:outline-none focus:border-brand-cyan" 
                            placeholder="1,560 kg"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono text-neutral-500 uppercase font-bold">Tração</label>
                          <input 
                            value={formTraction} 
                            onChange={(e) => setFormTraction(e.target.value)} 
                            className="w-full bg-neutral-950 border border-neutral-800 p-2 text-xs font-mono rounded text-white focus:outline-none focus:border-brand-cyan" 
                            placeholder="ATTESA AWD"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-sans text-xs font-semibold text-neutral-300 block">
                        Descrição das Modificações / Histórico
                      </label>
                      <textarea 
                        rows={3}
                        value={formDescription}
                        onChange={(e) => setFormDescription(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 focus:border-brand-cyan text-white text-sm p-3 rounded-lg focus:outline-none transition-colors"
                        placeholder="Insira detalhes adicionais sobre o histórico de modificações, upgrades mecânicos de motor, suspensão ou eletrônica que qualificam este anúncio." 
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="font-sans text-xs font-semibold text-neutral-300 block">
                          Modificações Visuais / Mecânicas (1 por linha)
                        </label>
                        <textarea 
                          rows={4}
                          value={formBulletsText}
                          onChange={(e) => setFormBulletsText(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-800 focus:border-brand-cyan text-white text-xs p-3 rounded-lg focus:outline-none font-mono"
                          placeholder="Turbina de maior pressão&#10;Intercooler frontal customizado&#10;Injeção eletrônica fueltech"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="font-sans text-xs font-semibold text-neutral-300 block">
                          Tags Recomendadas (Separadas por vírgula)
                        </label>
                        <textarea 
                          rows={4}
                          value={formTagsText}
                          onChange={(e) => setFormTagsText(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-800 focus:border-brand-cyan text-white text-xs p-3 rounded-lg focus:outline-none font-mono"
                          placeholder="UPGRADED, AWD, LEGEND, TURBO"
                        />
                      </div>
                    </div>
                  </div>

                  {/* SEÇÃO 3: CONTATOS DIRETO DO ANUNCIANTE */}
                  <div className="space-y-4 bg-neutral-950/40 p-4 sm:p-5 rounded-xl border border-neutral-850">
                    <div className="border-b border-neutral-900 pb-2 mb-2 flex items-center justify-between">
                      <h3 className="font-display text-xs font-extrabold uppercase italic text-brand-cyan tracking-wider flex items-center gap-1.5">
                        <span className="text-brand-orange">■</span> 3. Contatos para Negociação
                      </h3>
                      <span className="text-[9px] font-mono text-neutral-500 uppercase">Opcional</span>
                    </div>

                    <p className="text-[11px] text-neutral-400 font-sans leading-relaxed">
                      Preencha os dados do responsável pela venda. Os clientes poderão ligar ou enviar mensagens diretamente no WhatsApp cadastrado. Layout expandido otimizado para o PC.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      <div className="space-y-1.5">
                        <label className="font-sans text-xs font-semibold text-neutral-300 block">
                          Nome do Responsável
                        </label>
                        <input 
                          value={formContactName}
                          onChange={(e) => setFormContactName(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-800 focus:border-brand-cyan text-white text-sm p-3 rounded-lg focus:outline-none transition-all duration-200"
                          placeholder="EX: Nícolas Souza" 
                          type="text"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="font-sans text-xs font-semibold text-neutral-300 block">
                          WhatsApp (DDI + DDD + Celular)
                        </label>
                        <input 
                          value={formContactPhone}
                          onChange={(e) => setFormContactPhone(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-800 focus:border-brand-cyan text-white text-sm p-3 rounded-lg focus:outline-none font-mono transition-all duration-200"
                          placeholder="EX: 5511987654321" 
                          type="text"
                        />
                        <p className="text-[9px] text-neutral-500 font-sans">DDI (55) + DDD + celular.</p>
                      </div>

                      <div className="space-y-1.5 md:col-span-2 lg:col-span-1">
                        <label className="font-sans text-xs font-semibold text-neutral-300 block">
                          E-mail de Contato
                        </label>
                        <input 
                          value={formContactEmail}
                          onChange={(e) => setFormContactEmail(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-800 focus:border-brand-cyan text-white text-sm p-3 rounded-lg focus:outline-none transition-all duration-200"
                          placeholder="EX: nicolas@gmail.com" 
                          type="email"
                        />
                      </div>
                    </div>

                    {editingVehicleId && (
                      <div className="border-t border-neutral-900 pt-4 mt-3">
                        <label className="font-sans text-xs font-semibold text-neutral-300 block mb-2">
                          Status de Comercialização do Veículo <span className="text-brand-orange font-mono text-[9px]">(Opção de Estoque)</span>
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            setFormIsSold(!formIsSold);
                            showToast(
                              !formIsSold 
                                ? 'Ficará marcado como VENDIDO! Clique em "Atualizar Veículo" para salvar as alterações.' 
                                : 'Voltará a ficar DISPONÍVEL! Clique em "Atualizar Veículo" para salvar as alterações.',
                              'info'
                            );
                          }}
                          className={`w-full py-3.5 px-4 rounded-lg font-display text-xs font-bold uppercase italic tracking-wider transition-all duration-200 border flex items-center justify-center gap-2 cursor-pointer ${
                            formIsSold 
                              ? 'bg-red-500/10 text-brand-red border-brand-red shadow-[0_0_15px_rgba(239,68,68,0.25)] hover:bg-red-500/15' 
                              : 'bg-neutral-950 text-neutral-400 border-neutral-800 hover:text-white hover:border-neutral-700 hover:bg-neutral-900'
                          }`}
                        >
                          <span className={`w-2.5 h-2.5 rounded-full ${formIsSold ? 'bg-brand-red animate-pulse' : 'bg-neutral-600'}`} />
                          <span>{formIsSold ? '⚠️ veículo marcado como vendido (Clique para reverter)' : '✓ disponível para venda (Clique para marcar como vendido)'}</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* SEÇÃO 4: CONFIGURAÇÃO DE IMAGENS */}
                  <div className="space-y-4 bg-neutral-950/40 p-4 sm:p-5 rounded-xl border border-neutral-850">
                    <div className="border-b border-neutral-900 pb-2 mb-2">
                      <h3 className="font-display text-xs font-extrabold uppercase italic text-brand-cyan tracking-wider flex items-center gap-1.5">
                        <span className="text-brand-orange">■</span> 4. Imagem de Capa & Galeria
                      </h3>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-sans text-xs font-semibold text-neutral-300 block">
                        Link URL da Imagem de Capa <span className="text-brand-red font-bold">*</span>
                      </label>
                      <input 
                        value={formImage}
                        onChange={(e) => setFormImage(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 focus:border-brand-cyan text-white text-sm p-3 rounded-lg focus:outline-none font-mono"
                        placeholder="https://exemplo.com/porsche_capa.jpg" 
                        type="text"
                      />
                      <p className="text-[10px] text-neutral-500 font-sans">Insira um link direto de imagem (JPG / PNG).</p>
                    </div>

                    {/* Galeria de Fotos Adicionais */}
                    <div className="space-y-3.5 pt-3 border-t border-neutral-900">
                      <div>
                        <span className="font-sans text-xs font-semibold text-neutral-300 block">
                          Carrossel de Imagens Adicionais (Galeria)
                        </span>
                        <p className="text-[10px] text-neutral-500 font-sans">Insira links extras de fotos para criar a galeria rotativa de imagens do carro.</p>
                      </div>

                      {/* Galeria Grid Visualizar */}
                      {formGallery.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {formGallery.map((url, idx) => (
                            <div key={idx} className="relative group aspect-video rounded-lg overflow-hidden border border-neutral-800 bg-neutral-950">
                              <img 
                                src={url} 
                                alt={`Foto ${idx + 1}`} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                                referrerPolicy="no-referrer"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=600';
                                }}
                              />
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <button
                                  type="button"
                                  onClick={() => setFormGallery(prev => prev.filter((_, i) => i !== idx))}
                                  className="p-1.5 bg-brand-red rounded-full text-white hover:bg-neutral-950 transition-colors shadow-lg cursor-pointer"
                                  title="Remover da Galeria"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <span className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-black/75 rounded text-[9px] font-mono text-neutral-400">
                                Foto {idx + 1}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="border border-dashed border-neutral-850 py-5 rounded-lg text-center bg-neutral-950/60">
                          <p className="font-mono text-[10px] text-neutral-600 uppercase tracking-wider">Nenhuma foto adicional cadastrada</p>
                        </div>
                      )}

                      {/* Inputs da galeria */}
                      <div className="space-y-2">
                        <div className="flex gap-2">
                          <input 
                            value={galleryInput}
                            onChange={(e) => setGalleryInput(e.target.value)}
                            className="flex-grow bg-neutral-950 border border-neutral-800 focus:border-brand-cyan text-white text-xs p-3 rounded-lg focus:outline-none font-mono"
                            placeholder="Insira o link de mais uma imagem..." 
                            type="text"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              if (!galleryInput.trim()) {
                                showToast('Favor informar uma URL de imagem válida.', 'error');
                                return;
                              }
                              setFormGallery(prev => [...prev, galleryInput.trim()]);
                              setGalleryInput('');
                              showToast('Imagem adicionada com sucesso!', 'success');
                            }}
                            className="px-4 py-2 bg-brand-cyan hover:bg-cyan-500 text-neutral-950 font-mono text-xs font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                          >
                            Adicionar
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Publishing trigger submission buttons */}
                  <div className="flex gap-3 pt-4">
                    <button 
                      type="submit"
                      className="flex-1 bg-brand-orange hover:bg-amber-600 active:scale-95 text-neutral-950 font-display font-black italic uppercase tracking-wider py-4 rounded-lg skew-container transition-transform shadow-md text-sm cursor-pointer"
                    >
                      <span className="unskew block">
                        {editingVehicleId ? 'Atualizar Veículo' : 'Publicar Veículo'}
                      </span>
                    </button>
                    {editingVehicleId && (
                      <button 
                        type="button"
                        onClick={clearForm}
                        className="border border-neutral-700 hover:bg-neutral-800 px-4 py-4 rounded-lg font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
                      >
                        Cancelar
                      </button>
                    )}
                  </div>

                </form>

              </div>

            </section>

          </div>
        </div>

      </div>

      {/* Custom Confirmation Modal */}
      {confirmDelete.show && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-neutral-900 border border-brand-red/30 rounded-xl max-w-md w-full p-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-brand-red" />
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 bg-brand-red/15 rounded-full text-brand-red flex-shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold uppercase italic text-white flex items-center">
                  EXCLUIR ANÚNCIO?
                </h3>
                <p className="text-xs font-sans text-neutral-400 mt-2">
                  Você tem certeza absoluta que deseja excluir permanentemente o veículo <span className="font-bold text-brand-orange">"{confirmDelete.vehicleName}"</span> do estoque da Geral Cars? Esta ação não pode ser desfeita.
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-3 font-mono text-xs">
              <button 
                onClick={() => setConfirmDelete({ show: false, vehicleId: '', vehicleName: '' })}
                className="px-4 py-2 bg-neutral-800 hover:bg-neutral-750 text-neutral-300 hover:text-white rounded border border-neutral-750 transition-colors cursor-pointer"
              >
                CANCELAR
              </button>
              <button 
                onClick={handleConfirmDelete}
                className="px-5 py-2 bg-brand-red hover:bg-red-650 text-white rounded font-bold uppercase tracking-wider transition-colors shadow-lg active:scale-95 cursor-pointer"
              >
                DESEJO EXCLUIR
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Toast Alert */}
      {toast.show && (
        <div className="fixed top-24 right-4 md:right-8 z-[350] p-4 bg-neutral-900 border border-neutral-800 rounded-xl shadow-2xl max-w-sm w-full flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className={`p-2 rounded-full flex-shrink-0 ${
            toast.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
            toast.type === 'error' ? 'bg-brand-red/10 text-brand-red border border-brand-red/20' :
            'bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20'
          }`}>
            {toast.type === 'success' ? <CheckCircle className="w-5 h-5" /> :
             toast.type === 'error' ? <AlertTriangle className="w-5 h-5" /> :
             <HelpCircle className="w-5 h-5" />}
          </div>
          <div className="flex-grow">
            <p className="text-xs font-mono font-medium text-white">{toast.message}</p>
          </div>
          <button 
            onClick={() => setToast({ ...toast, show: false })}
            className="p-1 hover:bg-neutral-800 rounded text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

    </div>
  );
}
