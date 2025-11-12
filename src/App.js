import React, { useState } from 'react';
import { Share2, Plus, Trash2, Copy, MapPin, Phone, Heart } from 'lucide-react';

export default function RibbonLoop() {
  const [wishlists, setWishlists] = useState([]);
  const [currentWishlist, setCurrentWishlist] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    recipientName: '',
    occasion: 'birthday',
    date: '',
    plannerName: '',
    items: [],
    newItem: {
      text: '',
      price: '',
      category: 'other',
      sourceKnown: false,
      source: ''
    }
  });

  // Default items by occasion
  const defaultItems = {
    birthday: [
      { text: 'Birthday Cake', category: 'homegoods', price: '', sourceKnown: false, source: '' },
      { text: 'Party Decorations', category: 'homegoods', price: '', sourceKnown: false, source: '' },
      { text: 'Balloons & Streamers', category: 'homegoods', price: '', sourceKnown: false, source: '' },
      { text: 'Party Favors', category: 'other', price: '', sourceKnown: false, source: '' }
    ],
    wedding: [
      { text: 'Wedding Rings', category: 'other', price: '', sourceKnown: false, source: '' },
      { text: 'Wedding Dress', category: 'clothing', price: '', sourceKnown: false, source: '' },
      { text: 'Wedding Flowers', category: 'homegoods', price: '', sourceKnown: false, source: '' },
      { text: 'Catering Service', category: 'experiences', price: '', sourceKnown: false, source: '' }
    ],
    anniversary: [
      { text: 'Anniversary Dinner', category: 'experiences', price: '', sourceKnown: false, source: '' },
      { text: 'Romantic Gifts', category: 'other', price: '', sourceKnown: false, source: '' },
      { text: 'Flowers', category: 'homegoods', price: '', sourceKnown: false, source: '' },
      { text: 'Champagne/Wine', category: 'other', price: '', sourceKnown: false, source: '' }
    ],
    engagement: [
      { text: 'Engagement Ring', category: 'other', price: '', sourceKnown: false, source: '' },
      { text: 'Engagement Party Supplies', category: 'homegoods', price: '', sourceKnown: false, source: '' },
      { text: 'Photography Session', category: 'experiences', price: '', sourceKnown: false, source: '' },
      { text: 'Champagne Toast', category: 'other', price: '', sourceKnown: false, source: '' }
    ],
    graduation: [
      { text: 'Graduation Gown', category: 'clothing', price: '', sourceKnown: false, source: '' },
      { text: 'Laptop/Electronics', category: 'electronics', price: '', sourceKnown: false, source: '' },
      { text: 'Professional Books', category: 'books', price: '', sourceKnown: false, source: '' },
      { text: 'Graduation Party', category: 'experiences', price: '', sourceKnown: false, source: '' }
    ],
    babyshower: [
      { text: 'Baby Clothes', category: 'clothing', price: '', sourceKnown: false, source: '' },
      { text: 'Baby Crib', category: 'homegoods', price: '', sourceKnown: false, source: '' },
      { text: 'Diapers & Wipes', category: 'homegoods', price: '', sourceKnown: false, source: '' },
      { text: 'Baby Toys', category: 'other', price: '', sourceKnown: false, source: '' }
    ],
    housewarming: [
      { text: 'Kitchen Utensils', category: 'homegoods', price: '', sourceKnown: false, source: '' },
      { text: 'Bed Sheets', category: 'homegoods', price: '', sourceKnown: false, source: '' },
      { text: 'Home Decor', category: 'homegoods', price: '', sourceKnown: false, source: '' },
      { text: 'Housewarming Plants', category: 'homegoods', price: '', sourceKnown: false, source: '' }
    ],
    other: [
      { text: 'Gift Item 1', category: 'other', price: '', sourceKnown: false, source: '' }
    ]
  };

  const handleOccasionChange = (occasion) => {
    setFormData({
      ...formData,
      occasion: occasion,
      items: defaultItems[occasion] ? defaultItems[occasion].map(item => ({
        id: Date.now() + Math.random(),
        ...item
      })) : []
    });
  };

  const createWishlist = () => {
    if (!formData.title || !formData.date || !formData.recipientName) {
      alert('Please fill in title, recipient name, and date');
      return;
    }

    const newWishlist = {
      id: Date.now(),
      title: formData.title,
      recipientName: formData.recipientName,
      plannerName: formData.plannerName,
      occasion: formData.occasion,
      date: formData.date,
      items: formData.items,
      createdAt: new Date().toLocaleDateString(),
      shareCode: Math.random().toString(36).substr(2, 9).toUpperCase()
    };

    setWishlists([...wishlists, newWishlist]);
    setCurrentWishlist(newWishlist.id);
    setFormData({
      title: '',
      recipientName: '',
      occasion: 'birthday',
      date: '',
      plannerName: '',
      items: defaultItems.birthday.map(item => ({
        id: Date.now() + Math.random(),
        ...item
      })),
      newItem: {
        text: '',
        price: '',
        category: 'other',
        sourceKnown: false,
        source: ''
      }
    });
  };

  const addItem = () => {
    if (formData.newItem.text.trim()) {
      setFormData({
        ...formData,
        items: [
          ...formData.items,
          {
            id: Date.now(),
            ...formData.newItem
          }
        ],
        newItem: {
          text: '',
          price: '',
          category: 'other',
          sourceKnown: false,
          source: ''
        }
      });
    }
  };

  const removeItem = (id) => {
    setFormData({
      ...formData,
      items: formData.items.filter(item => item.id !== id)
    });
  };

  const deleteWishlist = (id) => {
    setWishlists(wishlists.filter(w => w.id !== id));
    if (currentWishlist === id) setCurrentWishlist(null);
  };

  const generateShareText = (wishlist) => {
    const itemsList = wishlist.items.map(item => {
      let text = `• ${item.text}`;
      if (item.price) text += ` ($${item.price})`;
      if (item.sourceKnown && item.source) text += ` [Available at: ${item.source}]`;
      else if (item.sourceKnown) text += ` [Source location known]`;
      return text;
    }).join('\n');
    
    return `🎀 RibbonLoop - ${wishlist.occasion.toUpperCase()} WISHLIST\n\n💝 For: ${wishlist.recipientName}\n📋 Event: ${wishlist.title}\n📅 Date: ${wishlist.date}${wishlist.plannerName ? `\n👥 Organized by: ${wishlist.plannerName}` : ''}\n\n🎁 WISH LIST:\n${itemsList}\n\n🔗 Share Code: ${wishlist.shareCode}\n\n✨ Powered by RibbonLoop`;
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('✨ Copied to clipboard! Paste on WhatsApp or share anywhere.');
  };

  const getOccasionEmoji = (occasion) => {
    const emojis = {
      birthday: '🎂',
      wedding: '💍',
      anniversary: '💕',
      graduation: '🎓',
      engagement: '💎',
      babyshower: '👶',
      housewarming: '🏠',
      other: '🎁'
    };
    return emojis[occasion] || '🎁';
  };

  const getCategoryColor = (category) => {
    const colors = {
      clothing: 'bg-blue-100 text-blue-700',
      electronics: 'bg-purple-100 text-purple-700',
      experiences: 'bg-yellow-100 text-yellow-700',
      homegoods: 'bg-green-100 text-green-700',
      books: 'bg-red-100 text-red-700',
      other: 'bg-gray-100 text-gray-700'
    };
    return colors[category] || colors.other;
  };

  const openWishlist = (id) => {
    setCurrentWishlist(id);
  };

  const activeWishlist = wishlists.find(w => w.id === currentWishlist);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-pink-50 flex flex-col">
      <div className="flex-1">
        <div className="max-w-7xl mx-auto p-6">
          {/* Header with Logo */}
          <div className="text-center mb-8">
            <div className="inline-block mb-6">
              {/* Replace with your logo - update the image src below */}
              <img 
                src="/logo.png" 
                alt="RibbonLoop Logo" 
                className="mx-auto h-16"
              />
            </div>
            
            {/* Intro Section */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6 max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Welcome to RibbonLoop 🎀</h2>
              <p className="text-gray-700 mb-3">
                RibbonLoop makes it easy to share your wishes for special moments in life. Whether it's a birthday, wedding, anniversary, or any celebration, you can create a beautiful wishlist and share it with loved ones.
              </p>
              <p className="text-gray-600 text-sm">
                <strong>How it works:</strong> Create a wishlist on the left, add your favorite items with prices and where to find them, then share directly via WhatsApp. Your friends and family will know exactly what you'd love!
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Creation Panel */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-xl p-6 sticky top-6">
                <h2 className="text-xl font-bold text-rose-900 mb-4">✨ New Wishlist</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Recipient Name *</label>
                    <input
                      type="text"
                      placeholder="Sarah's"
                      value={formData.recipientName}
                      onChange={(e) => setFormData({...formData, recipientName: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Event Title *</label>
                    <input
                      type="text"
                      placeholder="21st Birthday Party"
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Occasion *</label>
                    <select
                      value={formData.occasion}
                      onChange={(e) => handleOccasionChange(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                    >
                      <option value="birthday">🎂 Birthday</option>
                      <option value="wedding">💍 Wedding</option>
                      <option value="anniversary">💕 Anniversary</option>
                      <option value="engagement">💎 Engagement</option>
                      <option value="graduation">🎓 Graduation</option>
                      <option value="babyshower">👶 Baby Shower</option>
                      <option value="housewarming">🏠 Housewarming</option>
                      <option value="other">🎁 Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Event Date *</label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Planner/Organizer (optional)</label>
                    <input
                      type="text"
                      placeholder="e.g., Mom, Planning Committee"
                      value={formData.plannerName}
                      onChange={(e) => setFormData({...formData, plannerName: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>

                  <div className="border-t pt-4">
                    <h3 className="font-semibold text-gray-900 mb-3">Add More Items</h3>
                    
                    <div className="space-y-3">
                      <input
                        type="text"
                        placeholder="Item name"
                        value={formData.newItem.text}
                        onChange={(e) => setFormData({...formData, newItem: {...formData.newItem, text: e.target.value}})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm"
                      />

                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="number"
                          placeholder="Price (optional)"
                          value={formData.newItem.price}
                          onChange={(e) => setFormData({...formData, newItem: {...formData.newItem, price: e.target.value}})}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm"
                        />
                        <select
                          value={formData.newItem.category}
                          onChange={(e) => setFormData({...formData, newItem: {...formData.newItem, category: e.target.value}})}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm"
                        >
                          <option value="clothing">👕 Clothing</option>
                          <option value="electronics">💻 Electronics</option>
                          <option value="experiences">🎭 Experiences</option>
                          <option value="homegoods">🏠 Home</option>
                          <option value="books">📚 Books</option>
                          <option value="other">🎁 Other</option>
                        </select>
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="sourceKnown"
                          checked={formData.newItem.sourceKnown}
                          onChange={(e) => setFormData({...formData, newItem: {...formData.newItem, sourceKnown: e.target.checked}})}
                          className="rounded"
                        />
                        <label htmlFor="sourceKnown" className="text-sm font-medium text-gray-700">Know where to get it?</label>
                      </div>

                      {formData.newItem.sourceKnown && (
                        <input
                          type="text"
                          placeholder="e.g., Nike Store, Amazon, Zara"
                          value={formData.newItem.source}
                          onChange={(e) => setFormData({...formData, newItem: {...formData.newItem, source: e.target.value}})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm"
                        />
                      )}

                      <button
                        onClick={addItem}
                        className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white px-3 py-2 rounded-lg hover:from-rose-600 hover:to-pink-600 transition font-semibold flex items-center justify-center gap-2"
                      >
                        <Plus size={18} /> Add Item
                      </button>
                    </div>
                  </div>

                  {formData.items.length > 0 && (
                    <div className="bg-rose-50 p-3 rounded-lg max-h-48 overflow-y-auto">
                      <p className="text-sm font-semibold text-rose-900 mb-2">{formData.items.length} item{formData.items.length !== 1 ? 's' : ''} ready</p>
                      <div className="space-y-2">
                        {formData.items.map(item => (
                          <div key={item.id} className="flex items-center justify-between bg-white p-2 rounded text-xs">
                            <span className="text-gray-700 truncate">{item.text}</span>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-red-500 hover:text-red-700 ml-2"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    onClick={createWishlist}
                    className="w-full bg-gradient-to-r from-purple-600 to-rose-600 text-white font-bold py-3 rounded-lg hover:from-purple-700 hover:to-rose-700 transition shadow-lg"
                  >
                    🎀 Create Wishlist
                  </button>
                </div>
              </div>
            </div>

            {/* Wishlists & Details Panel */}
            <div className="lg:col-span-2">
              {wishlists.length === 0 ? (
                <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                  <div className="text-6xl mb-4">🎀</div>
                  <p className="text-gray-600 text-lg font-semibold">No wishlists yet!</p>
                  <p className="text-gray-500 mt-2">Create your first wishlist to get started</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Wishlist Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {wishlists.map(wishlist => (
                      <div
                        key={wishlist.id}
                        onClick={() => openWishlist(wishlist.id)}
                        className={`bg-white rounded-lg shadow-lg p-4 cursor-pointer transition transform hover:scale-105 border-2 ${
                          currentWishlist === wishlist.id ? 'border-rose-500 ring-2 ring-rose-300' : 'border-transparent'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="text-3xl mb-1">{getOccasionEmoji(wishlist.occasion)}</div>
                            <h3 className="font-bold text-gray-900 text-sm">{wishlist.title}</h3>
                            <p className="text-xs text-gray-600 font-semibold">For: {wishlist.recipientName}</p>
                            <p className="text-xs text-gray-500 mt-1">{wishlist.date}</p>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteWishlist(wishlist.id);
                            }}
                            className="text-red-500 hover:text-red-700 transition"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                        <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded p-2">
                          <p className="text-xs text-gray-700 font-semibold">{wishlist.items.length} wish{wishlist.items.length !== 1 ? 'es' : ''}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Active Wishlist Details */}
                  {activeWishlist && (
                    <div className="bg-white rounded-lg shadow-xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-3xl font-bold text-gray-900">
                          {getOccasionEmoji(activeWishlist.occasion)} {activeWishlist.title}
                        </h2>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-gradient-to-br from-rose-100 to-pink-100 rounded-lg p-4">
                          <p className="text-xs text-gray-600 mb-1">For</p>
                          <p className="font-bold text-rose-900 text-lg">{activeWishlist.recipientName}</p>
                        </div>
                        <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg p-4">
                          <p className="text-xs text-gray-600 mb-1">Date</p>
                          <p className="font-bold text-purple-900">{activeWishlist.date}</p>
                        </div>
                        {activeWishlist.plannerName && (
                          <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg p-4 col-span-2">
                            <p className="text-xs text-gray-600 mb-1">Organized by</p>
                            <p className="font-bold text-blue-900">{activeWishlist.plannerName}</p>
                          </div>
                        )}
                      </div>

                      <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-lg p-3 mb-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs text-gray-600">Share Code</p>
                            <p className="font-mono font-bold text-rose-900">{activeWishlist.shareCode}</p>
                          </div>
                          <button
                            onClick={() => copyToClipboard(activeWishlist.shareCode)}
                            className="bg-rose-500 text-white px-3 py-2 rounded hover:bg-rose-600 transition"
                          >
                            <Copy size={16} />
                          </button>
                        </div>
                      </div>

                      <div className="mb-6">
                        <h3 className="font-bold text-gray-900 mb-4 text-lg">🎁 Wish Items</h3>
                        {activeWishlist.items.length === 0 ? (
                          <p className="text-gray-500 italic text-center py-8">No items added yet</p>
                        ) : (
                          <div className="space-y-3">
                            {activeWishlist.items.map(item => (
                              <div key={item.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-rose-300 transition">
                                <div className="flex items-start justify-between gap-3">
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                      <span className="text-lg font-semibold text-gray-900">{item.text}</span>
                                      <span className={`text-xs px-2 py-1 rounded-full font-semibold ${getCategoryColor(item.category)}`}>
                                        {item.category}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-gray-600 flex-wrap">
                                      {item.price && (
                                        <span className="font-semibold text-gray-900">${item.price}</span>
                                      )}
                                      {item.sourceKnown && (
                                        <div className="flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded">
                                          <MapPin size={14} />
                                          <span className="text-xs font-semibold">{item.source || 'Source known'}</span>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                  <button
                                    onClick={() => {
                                      const updatedItems = activeWishlist.items.filter(i => i.id !== item.id);
                                      const updatedWishlist = { ...activeWishlist, items: updatedItems };
                                      setWishlists(wishlists.map(w => w.id === activeWishlist.id ? updatedWishlist : w));
                                    }}
                                    className="text-red-500 hover:text-red-700 transition"
                                  >
                                    <Trash2 size={18} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="space-y-3">
                        <button
                          onClick={() => copyToClipboard(generateShareText(activeWishlist))}
                          className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold py-3 rounded-lg hover:from-green-600 hover:to-emerald-600 transition flex items-center justify-center gap-2 shadow-lg"
                        >
                          <Share2 size={20} />
                          Share on WhatsApp
                        </button>
                        <button
                          onClick={() => copyToClipboard(generateShareText(activeWishlist))}
                          className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold py-3 rounded-lg hover:from-blue-600 hover:to-blue-700 transition flex items-center justify-center gap-2"
                        >
                          <Copy size={20} />
                          Copy to Clipboard
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-rose-900 to-purple-900 text-white mt-12">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* About */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="text-2xl">🎀</div>
                <h3 className="font-bold text-lg">RibbonLoop</h3>
              </div>
              <p className="text-rose-100 text-sm">Making celebrations special by connecting wishers with gift givers across Africa.</p>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-bold text-lg mb-3">Contact Us</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <Phone size={16} className="mt-1 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="font-semibold text-rose-100">Malawi</p>
                    <p className="text-rose-100">+265 884 467 742</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Phone size={16} className="mt-1 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="font-semibold text-rose-100">Zambia</p>
                    <p className="text-rose-100">+260 970 664 944</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Phone size={16} className="mt-1 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="font-semibold text-rose-100">Zimbabwe</p>
                    <p className="text-rose-100">+263 990 872 200</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-lg mb-3">Features</h3>
              <ul className="space-y-2 text-rose-100 text-sm">
                <li className="flex items-center gap-2">
                  <span>✨</span> Create Beautiful Wishlists
                </li>
                <li className="flex items-center gap-2">
                  <span>🎁</span> Share via WhatsApp
                </li>
                <li className="flex items-center gap-2">
                  <span>💝</span> Track Gift Items
                </li>
                <li className="flex items-center gap-2">
                  <span>📍</span> Find Where to Buy
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-rose-700 mt-8 pt-6">
            <div className="mb-6 text-center">
              <button
                onClick={() => {
                  const message = "🎀 Hey! I just discovered RibbonLoop - a cool app to create and share wishlists for birthdays, weddings, and celebrations. You should check it out and create your own wishlist! 🎁\n\nhttps://ribbonloop.vercel.app";
                  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
                  window.open(whatsappUrl, '_blank');
                }}
                className="bg-green-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-600 transition inline-flex items-center gap-2"
              >
                <Share2 size={20} />
                Invite Friends to RibbonLoop
              </button>
            </div>
            <p className="text-rose-200 text-sm text-center">
              Made with <Heart size={14} className="inline text-red-400" /> for celebrations across Africa
            </p>
            <p className="text-rose-300 text-xs mt-2 text-center">© 2024 RibbonLoop. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
