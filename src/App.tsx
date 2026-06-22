/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import DrawerMenu from './components/DrawerMenu';
import HomeView from './components/HomeView';
import InventoryView from './components/InventoryView';
import DetailView from './components/DetailView';
import AdminView from './components/AdminView';
import LoginModal from './components/LoginModal';
import { INITIAL_VEHICLES } from './data';
import { Vehicle } from './types';
import { getVehicles, saveVehicle } from './lib/firebase';

export default function App() {
  // Load initial dataset with local session storage fallback
  const [vehicles, setVehicles] = useState<Vehicle[]>(() => {
    const saved = localStorage.getItem('geral_cars_vehicles');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_VEHICLES;
      }
    }
    return INITIAL_VEHICLES;
  });

  // Track Firestore sync state
  const [isSyncing, setIsSyncing] = useState<boolean>(true);

  // Synchronize with Firebase Firestore
  useEffect(() => {
    async function syncFirestoreData() {
      try {
        console.log("Iniciando sincronização com Firestore...");
        const dbList = await getVehicles();
        if (dbList.length === 0) {
          console.log("Banco de dados Firestore vazio. Semeando dados...");
          // Get local vehicles from state (which loaded from localStorage)
          // to make sure we don't lose custom postings created on the PC.
          await Promise.all(vehicles.map(v => saveVehicle(v)));
          console.log("Semeamento concluído com sucesso.");
        } else {
          console.log("Dados carregados com sucesso do Firestore:", dbList.length);
          setVehicles(dbList);
        }
      } catch (err) {
        console.error("Falha ao sincronizar dados com o Firestore:", err);
      } finally {
        setIsSyncing(false);
      }
    }
    syncFirestoreData();
  }, []);

  // Authorization and restricted credentials states
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('geral_cars_logged_in') === 'true';
  });
  const [showLoginModal, setShowLoginModal] = useState(false);

  // Track state selections
  const [currentView, setView] = useState<'home' | 'inventory' | 'detail' | 'admin'>('home');
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>('skyline-r34');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('geral_cars_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist login state
  useEffect(() => {
    localStorage.setItem('geral_cars_logged_in', isLoggedIn ? 'true' : 'false');
  }, [isLoggedIn]);

  // Guard access to the admin page
  useEffect(() => {
    if (currentView === 'admin' && !isLoggedIn) {
      setView('home');
      setShowLoginModal(true);
    }
  }, [currentView, isLoggedIn]);

  // Persist vehicles list
  useEffect(() => {
    localStorage.setItem('geral_cars_vehicles', JSON.stringify(vehicles));
  }, [vehicles]);

  // Persist favorites lists
  useEffect(() => {
    localStorage.setItem('geral_cars_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Find active selected details car object
  const activeVehicle = vehicles.find(v => v.id === selectedVehicleId) || vehicles[0] || null;

  return (
    <div className="min-h-screen bg-neutral-950 text-white selection:bg-brand-cyan selection:text-neutral-900 overflow-x-hidden">
      
      {/* Drawer overlay side-sliding menus */}
      <DrawerMenu 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        setView={setView} 
        isLoggedIn={isLoggedIn}
        onOpenLogin={() => setShowLoginModal(true)}
        onLogout={() => {
          setIsLoggedIn(false);
          setView('home');
        }}
      />

      {/* Persistent global header nav */}
      <Navbar 
        currentView={currentView} 
        setView={setView} 
        toggleDrawer={() => setIsDrawerOpen(prev => !prev)} 
        isLoggedIn={isLoggedIn}
        onOpenLogin={() => setShowLoginModal(true)}
        onLogout={() => {
          setIsLoggedIn(false);
          setView('home');
        }}
      />

      {/* Main viewport panels */}
      <main className="min-h-[calc(100vh-140px)]">
        {currentView === 'home' && (
          <HomeView 
            vehicles={vehicles}
            setView={setView}
            setSelectedVehicleId={setSelectedVehicleId}
            setSearchQuery={setSearchQuery}
            setCategoryFilter={setCategoryFilter}
            setFavorites={setFavorites}
            favorites={favorites}
          />
        )}

        {currentView === 'inventory' && (
          <InventoryView 
            vehicles={vehicles}
            setView={setView}
            setSelectedVehicleId={setSelectedVehicleId}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            setFavorites={setFavorites}
            favorites={favorites}
          />
        )}

        {currentView === 'detail' && (
          <DetailView 
            vehicle={activeVehicle}
            setView={setView}
          />
        )}

        {currentView === 'admin' && (
          <AdminView 
            vehicles={vehicles}
            setVehicles={setVehicles}
            setSelectedVehicleId={setSelectedVehicleId}
            setView={setView}
            onLogout={() => {
              setIsLoggedIn(false);
              setView('home');
            }}
          />
        )}
      </main>

      {/* Login popup modal dialog box */}
      <LoginModal 
        isOpen={showLoginModal} 
        onClose={() => setShowLoginModal(false)} 
        onLoginSuccess={() => {
          setIsLoggedIn(true);
          setView('admin');
        }}
      />
    </div>
  );
}
