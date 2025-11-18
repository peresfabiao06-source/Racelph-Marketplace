import React, { createContext, useContext, useState, useEffect } from 'react';
import { ShoppingCart, Search, User, Menu, X, Star, Phone, MessageCircle, MapPin, Heart, Filter, Grid, List, Eye, Edit, Trash2, Plus, BarChart3, Package, Users, TrendingUp, Target, Zap, Shield, CheckCircle, UserPlus, Upload, DollarSign, Store, Mail, Lock, Building } from 'lucide-react';

// Este é um exemplo simplificado do frontend
// Para a versão completa com TypeScript, veja o artefato racelph-typescript-structure

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-800 rounded-full flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Racelph</h1>
                <p className="text-xs text-gray-600">Marketplace</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-12 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Bem-vindo ao Racelph Marketplace
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            O ponto de encontro do comércio em Moçambique
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors">
              Explorar Produtos
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-colors">
              Vender no Racelph
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Alcance</h3>
            <p className="text-gray-600">
              Alcance milhares de clientes em todo Moçambique
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Facilidade</h3>
            <p className="text-gray-600">
              Plataforma intuitiva e fácil de usar
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Segurança</h3>
            <p className="text-gray-600">
              Pagamentos seguros com M-Pesa e transferências
            </p>
          </div>
        </div>

        <div className="mt-12 bg-blue-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
            📚 Documentação Completa Disponível
          </h2>
          <div className="space-y-4 max-w-3xl mx-auto">
            <div className="bg-white rounded-lg p-4 shadow">
              <h3 className="font-semibold text-gray-900 mb-2">
                🏗️ Arquitetura TypeScript Completa
              </h3>
              <p className="text-gray-600 text-sm">
                Veja o artefato <strong>racelph-typescript-structure</strong> para a estrutura completa com TypeScript, incluindo todos os tipos, interfaces, API service, hooks personalizados e muito mais.
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 shadow">
              <h3 className="font-semibold text-gray-900 mb-2">
                🖥️ Backend Node.js + Express
              </h3>
              <p className="text-gray-600 text-sm">
                Veja o artefato <strong>racelph-backend</strong> para a API completa com autenticação JWT, upload de imagens, validação com Joi/Zod e muito mais.
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 shadow">
              <h3 className="font-semibold text-gray-900 mb-2">
                📊 Seller Dashboard Completo
              </h3>
              <p className="text-gray-600 text-sm">
                Veja o artefato <strong>racelph-seller-dashboard</strong> para o painel completo do vendedor com estatísticas, gestão de produtos e pedidos.
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 shadow">
              <h3 className="font-semibold text-gray-900 mb-2">
                ➕ Formulário de Adicionar Produto
              </h3>
              <p className="text-gray-600 text-sm">
                Veja o artefato <strong>racelph-add-product-form</strong> para o formulário completo com React Hook Form + Zod, upload de imagens e validação.
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 shadow">
              <h3 className="font-semibold text-gray-900 mb-2">
                🚀 Guia de Deploy
              </h3>
              <p className="text-gray-600 text-sm">
                Veja o artefato <strong>racelph-deploy-guide</strong> para instruções completas de deploy no Railway, Vercel, MongoDB Atlas e mais.
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 shadow">
              <h3 className="font-semibold text-gray-900 mb-2">
                📖 README Completo
              </h3>
              <p className="text-gray-600 text-sm">
                Veja o artefato <strong>racelph-readme</strong> para documentação completa, instalação, configuração e API documentation.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            📞 Contato do CEO
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="text-center">
              <Mail className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600 mb-1">Email</p>
              <a href="mailto:peresfabiao06@gmail.com" className="text-blue-600 hover:underline">
                peresfabiao06@gmail.com
              </a>
            </div>
            <div className="text-center">
              <Phone className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600 mb-1">Telefone / WhatsApp</p>
              <a href="tel:+258877068808" className="text-green-600 hover:underline">
                +258 87 706 8808
              </a>
            </div>
            <div className="text-center">
              <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600 mb-1">M-Pesa</p>
              <p className="text-purple-600 font-semibold">
                +258 85 606 8808
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            &copy; 2024 Racelph Marketplace - Fundado por Peres Fabião
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Todos os direitos reservados | Maputo, Moçambique 🇲🇿
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;