import { useState } from 'react'
import './App.css'
import tshirtImg from './assets/tshirt.jfif'
import jeansImg from './assets/jeans.jfif'
import hoodieImg from './assets/hoodie.jfif'
import blazerImg from './assets/blazer.jfif'

const ProductCard = ({ image, price, title }) => {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm">
      {/* 1. Image Attribute: Passed via 'image' prop */}
      <img src={image} alt={title} className="w-full h-48 object-cover rounded-xl mb-3" />
      
      <div className="flex flex-col">
        {/* 2. Price Attribute: We add a '$' and style it purple */}
        <span className="text-purple-600 font-bold text-lg">${price}</span>
        
        {/* 3. Title Attribute: Passed via 'title' prop */}
        <span className="text-gray-800 font-medium">{title}</span>
      </div>
    </div>
  );
};

const SidebarItem = ({ icon, label, active,onClick }) => (
  <div onClick={onClick}
   className={`flex items-center space-x-4 p-3 rounded-lg cursor-pointer transition-all ${active ? 'bg-white text-purple-600 shadow-md' : 'text-gray-400 hover:text-white'}`}>
    <span>{icon}</span>
    <span className="font-medium">{label}</span>
  </div>
);


export default function Dashboard() {
  // 'activeTab' holds the value, 'setActiveTab' is the function to change it
  const [activeTab, setActiveTab] = useState('Sales Product');
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* SIDEBAR */}
      <div className="w-64 bg-[#0f172a] p-6 text-white hidden md:block">
        <div className="mb-10 flex items-center space-x-2">
          <div className="w-10 h-10 bg-yellow-500 rounded-full"></div>{/* the circle for profile pic*/}
          <div>
            <p className="text-sm font-bold">Juliana Silva</p>
            <p className="text-xs text-gray-400">@reallygreatsite</p>
          </div>
        </div>
        <nav className="space-y-4">
          <SidebarItem icon="🏠" label="Home"  active={activeTab === 'Home'}  onClick={() => setActiveTab('Home')}/>
          <SidebarItem icon="📈" label="Statistic" active={activeTab === 'Statistic'}  onClick={() => setActiveTab('Statistic')}/>
          <SidebarItem icon="🛒" label="Sales Product"  active={activeTab === 'Sales Product'}  onClick={() => setActiveTab('Sales Product')}/>
        </nav>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-8">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">Sales Product <br/> <span className="text-purple-500 text-sm">3 Sales Found</span></h1>
          <input type="text" placeholder="Search..." className="bg-white px-4 py-2 rounded-full border border-gray-200 w-64" />
        </div>

        {/* The Graph Area (Simplified for now) */}
        <div className="bg-white p-6 rounded-3xl mb-8 h-64 shadow-sm border border-gray-50">
           <p className="text-gray-400">Chart Visualization Placeholder</p>
        </div>

        {/* THE PRODUCT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <ProductCard image={tshirtImg} price="389.99" title="Oversized T-shirt" />
          <ProductCard image={jeansImg} price="220.00" title="Jeans" />
          <ProductCard image={hoodieImg} price="431.99" title="Hoodie" />
          <ProductCard image={blazerImg} price="450.00" title="Formal Blazer" />
        </div>
      </div>
    </div>
  );
}
