import React, { useState, useEffect } from 'react';
import { Home, Utensils, Flame, TrendingUp, ShoppingBag, Brain, Search, Info, Plus, ChevronRight, ArrowRight, X, User, Check, Send } from 'lucide-react';
import mockMenu from './data/open_food_facts_sample.json';
import './index.css';

const CircularScore = ({ score }) => {
  const dash = `${score}, 100`;
  return (
    <div style={{ position: 'relative', width: '250px', height: '250px', margin: '0 auto' }}>
      <svg viewBox="0 0 36 36" className="circular-chart" style={{ transform: 'rotate(-90deg)', width: '100%', height: '100%' }}>
        <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
        <path className="circle" strokeDasharray={dash} stroke={score > 80 ? "var(--accent-success)" : score > 50 ? "var(--accent-warning)" : "var(--accent-danger)"} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
      </svg>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: '4rem', fontWeight: 'bold' }}>{score}</span>
        <span style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>Meal Score</span>
      </div>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('insights'); 
  const [dbUser, setDbUser] = useState({ 
    user_id: 1, username: 'Demo Judge', weekly_budget: 3000, spent_so_far: 450, health_goal: 'Optimize Energy' 
  });
  
  const [menuData, setMenuData] = useState(mockMenu);
  
  // Interactive Habit State!
  const [habitsData, setHabitsData] = useState([
    { name: "Eat a Vegetable at Lunch", color: "var(--accent-secondary)", streaks: [true, true, true, false, false, false, false] },
    { name: "Drink 2L Water", color: "#0ea5e9", streaks: [true, false, true, true, false, false, false] },
    { name: "No Sugar After 8 PM", color: "var(--accent-success)", streaks: [false, true, true, true, false, false, false] },
    { name: "10-Minute Morning Walk", color: "#f59e0b", streaks: [true, true, false, false, false, false, false] }
  ]);

  const TodayTab = () => (
    <div className="animate-fade-in" style={{ maxWidth: '900px', margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h2 style={{ fontSize: '3rem', margin: 0 }}>Today's Overview</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Welcome back, {dbUser.username}!</p>
        </div>
      </header>
      <div className="bento-card" style={{ padding: '4rem 2rem', textAlign: 'center', marginBottom: '2rem' }}>
        <CircularScore score={86} />
        <div style={{ display: 'flex', justifyContent: 'space-around', margin: '3rem 0 0' }}>
          <div><div style={{ color: 'var(--text-muted)' }}>Protein</div><div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>65g / 90g</div></div>
          <div><div style={{ color: 'var(--text-muted)' }}>Fiber</div><div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>18g / 25g</div></div>
        </div>
      </div>
      <div className="bento-card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', borderLeft: '6px solid var(--accent-warning)' }}>
        <Brain color="var(--accent-warning)" size={32} />
        <div>
          <h3 style={{ marginBottom: '0.25rem', color: 'var(--accent-warning)' }}>Actionable Nudge</h3>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>Your fiber is running low. Consider a serving of roasted chana before dinner!</p>
        </div>
      </div>
    </div>
  );

  const LogTab = () => {
    // Generate a massive grid of options based on our sample data to fill the screen
    const displayGrid = [...menuData, ...menuData].reverse();
    return (
      <div className="animate-fade-in" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Quick Log Database</h2>
        <input placeholder="Search global FSSAI & OpenFoodFacts datasets..." style={{ padding: '1.5rem', fontSize: '1.2rem', borderRadius: '16px', marginBottom: '2rem', width: '100%', border: '1px solid var(--border-color)', background: 'var(--card-bg)', color: 'white' }} />
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {displayGrid.map((food, i) => (
            <div key={`${food.id}-${i}`} className="bento-card" style={{ transition: 'transform 0.1s', cursor: 'pointer' }} onClick={() => alert(`Logged ${food.name} to Today's Dashboard!`)}>
              <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '12px' }}><span style={{ fontSize: '1.5rem' }}>{food.emoji}</span> {food.name}</h3>
              <div style={{ display: 'flex', gap: '8px' }}>
                 <span style={{ background: food.category === 'Junk' ? 'var(--accent-danger)' : 'var(--accent-success)', color: '#fff', padding: '4px 12px', borderRadius: '12px', fontWeight: 'bold', fontSize: '0.9rem' }}>Score {food.category === 'Junk' ? 35 : 92}</span>
                 <span style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', padding: '4px 12px', borderRadius: '12px', fontWeight: 'bold', fontSize: '0.9rem' }}>{food.nutrition?.calories} Cal</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const HabitsTab = () => {
    const toggleHabit = (hIndex, dIndex) => {
      const updated = [...habitsData];
      updated[hIndex].streaks[dIndex] = !updated[hIndex].streaks[dIndex];
      setHabitsData(updated);
    };

    return (
      <div className="animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Habit Streaks</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '2rem' }}>Click below to check off today's behavioral requirements!</p>
        
        <div style={{ display: 'grid', gap: '2rem' }}>
          {habitsData.map((habit, hIndex) => (
            <div key={hIndex} className="bento-card">
               <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '2rem' }}>
                 <Flame color={habit.color}/> {habit.name}
               </h3>
               <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 2rem' }}>
                 {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, dIndex) => {
                   const isDone = habit.streaks[dIndex];
                   return (
                     <div key={dIndex} style={{ textAlign: 'center', cursor: 'pointer', transform: isDone ? 'scale(1.1)' : 'scale(1)', transition: 'all 0.2s' }} onClick={() => toggleHabit(hIndex, dIndex)}>
                       <div style={{ width: '60px', height: '60px', borderRadius: '30px', background: isDone ? 'var(--accent-success)' : 'rgba(255,255,255,0.05)', border: isDone ? 'none' : '2px dashed var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                         {isDone && <Check size={28} color="#000" />}
                       </div>
                       <span style={{ color: isDone ? '#fff' : 'var(--text-muted)', fontWeight: isDone ? 'bold' : 'normal' }}>{day}</span>
                     </div>
                   );
                 })}
               </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const InsightsTab = () => {
    const [query, setQuery] = useState('');
    const [aiResponse, setAiResponse] = useState('');
    const [loading, setLoading] = useState(false);

    const askGemini = async (e) => {
      e.preventDefault();
      if(!query) return;
      setLoading(true);
      
      // MOCK AI FOR IDEATHON DEMO (No API key or backend needed!)
      setTimeout(() => {
        setAiResponse("Based on your local dataset, you have hit your protein goals consistently but are lacking in complex fiber. I highly recommend swapping out your afternoon Caramel Frappé for a handful of roasted almonds to stabilize your blood sugar crashes without exceeding your UPI budget!");
        setLoading(false);
        setQuery('');
      }, 1500); // 1.5s simulated thinking time
    };

    return (
      <div className="animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Deep Insights</h2>
        
        <div className="bento-card" style={{ marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '12px' }}><TrendingUp color="var(--accent-danger)"/> 7-Day Pattern Detection</h3>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>The system detected that your weekend scores consistently dip by 40%. Breakfast adherence is high, but late-night snacking is letting you down.</p>
        </div>

        <div className="bento-card">
           <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '12px' }}><Brain color="var(--accent-primary)"/> Live AI GenAI Coach</h3>
           <div className="ai-chat-output" style={{ marginBottom: '1.5rem', borderLeft: aiResponse ? '4px solid var(--accent-success)' : '4px solid rgba(255,255,255,0.1)' }}>
             {loading ? <span style={{ color: 'var(--accent-primary)' }}>Querying Gemini Cloud via Google API...</span> : aiResponse || "Hit the button to generate your tailored AI habit plan via Gemini!"}
           </div>

           <form onSubmit={askGemini} style={{ display: 'flex', gap: '1rem' }}>
             <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Write a custom prompt or ask generally..." style={{ flex: 1, margin: 0, padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'var(--card-bg)', color: 'white' }} />
             <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }} disabled={loading}>
               <Send size={18} /> Ask AI
             </button>
           </form>
        </div>
      </div>
    );
  };

  const OrderTab = () => {
    const [cart, setCart] = useState([]);
    const [nudge, setNudge] = useState({ active: false, triggerItem: null, altItem: null });

    const totalSpent = dbUser.spent_so_far + cart.reduce((s, c) => s + c.price_inr, 0);
    const budgetLeft = dbUser.weekly_budget - totalSpent;

    const handleAdd = (item) => {
      if (item.category === "Junk") {
        const alt = menuData.find(i => i.category === "Healthy Alternative" && i.craving_type === item.craving_type);
        if (alt) return setNudge({ active: true, triggerItem: item, altItem: alt });
      }
      pushCart(item);
    };

    const pushCart = (item) => setCart([...cart, { ...item, _cid: Math.random() }]);

    const handleCheckout = () => {
      if(cart.length === 0) return;
      setDbUser({...dbUser, spent_so_far: totalSpent});
      setCart([]);
      alert("Checkout simulated! Data captured locally.");
    };

    // To simulate a hyper-populated Swiggy storefront layout, we tile the 12 items heavily!
    const infiniteScrollStorefront = [...menuData, ...menuData, ...menuData, ...menuData];

    return (
      <div className="animate-fade-in" style={{ padding: '0 2rem' }}>
        <header style={{ marginBottom: '3rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ fontSize: '3rem', margin: 0 }}>Discover Dining</h2>
          <div style={{ textAlign: 'right' }}>
             <p style={{ color: 'var(--text-muted)' }}>UPI Budget Remaining</p>
             <h3 style={{ fontSize: '2rem', color: budgetLeft > 500 ? 'var(--accent-success)' : 'var(--accent-danger)' }}>₹{budgetLeft}</h3>
          </div>
        </header>

        <div style={{ display: 'flex', gap: '3rem' }}>
          <div className="store-grid" style={{ flex: 3 }}>
            {infiniteScrollStorefront.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="bento-card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ fontSize: '4rem', textAlign: 'center', marginBottom: '1rem' }}>{item.emoji}</div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{item.name}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', flex: 1 }}>{item.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>₹{item.price_inr}</span>
                  <button onClick={() => handleAdd(item)} className="btn-primary" style={{ padding: '0.5rem 1.5rem' }}>ADD</button>
                </div>
              </div>
            ))}
          </div>

          <div className="bento-card" style={{ flex: 1, minWidth: '350px', alignSelf: 'flex-start', position: 'sticky', top: '3rem' }}>
             <h3 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '12px' }}><ShoppingBag /> Your Cart</h3>
             <div style={{ minHeight: '150px' }}>
                {cart.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>Empty cart...</p> : cart.map((c) => (
                  <div key={c._cid} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid var(--border-color)' }}>
                    <span>{c.emoji} {c.name}</span>
                    <span style={{ fontWeight: 'bold' }}>₹{c.price_inr}</span>
                  </div>
                ))}
             </div>
             <button onClick={handleCheckout} className="btn-primary" style={{ width: '100%', marginTop: '2rem' }}>Checkout & Pay</button>
          </div>
        </div>

        {nudge.active && (
          <div className="nudge-overlay">
            <div className="nudge-modal animate-fade-in">
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--accent-primary)', marginBottom: '1.5rem', fontSize: '2rem' }}>
                 <Brain size={32}/> Pre-Decision AI Intercept
              </h2>
              <p style={{ fontSize: '1.2rem', marginBottom: '2rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
                 Before you add the <strong>{nudge.triggerItem.name}</strong> to your order... Swap it for <strong>{nudge.altItem.name}</strong> and save ₹{nudge.triggerItem.price_inr - nudge.altItem.price_inr} instantly!
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button onClick={() => { pushCart(nudge.altItem); setNudge({active: false}); }} className="btn-primary" style={{ flex: 2, padding: '1.5rem', fontSize: '1.2rem' }}>
                  Swap to {nudge.altItem.emoji} {nudge.altItem.name}
                </button>
                <button onClick={() => { pushCart(nudge.triggerItem); setNudge({active: false}); }} className="btn-primary" style={{ flex: 1, background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                  Ignore & Keep {nudge.triggerItem.emoji}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const navItems = [
    { id: 'today', icon: Home, label: 'Today' },
    { id: 'log', icon: Utensils, label: 'Log Meal' },
    { id: 'habits', icon: Flame, label: 'Habits' },
    { id: 'insights', icon: TrendingUp, label: 'Insights & AI' },
    { id: 'order', icon: ShoppingBag, label: 'Storefront' }
  ];

  return (
    <div className="desktop-layout">
      <nav className="desktop-sidebar">
        <div className="logo-container">
          <Brain size={36} color="var(--accent-primary)" />
          <h2 style={{ fontSize: '1.8rem', margin: 0 }}>NutriCoach</h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          {navItems.map(({ id, icon: Icon, label }) => (
            <button key={id} className={`nav-link ${activeTab === id ? 'active' : ''}`} onClick={() => setActiveTab(id)}>
              <Icon size={20} /> {label}
            </button>
          ))}
        </div>
        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '12px', padding: '1rem', background: 'var(--card-bg)', borderRadius: '12px' }}>
          <User size={24} color="var(--accent-primary)" />
          <div>
            <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{dbUser.username}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Ideathon Demo User</div>
          </div>
        </div>
      </nav>

      <main className="main-content">
        {activeTab === 'today' && <TodayTab />}
        {activeTab === 'log' && <LogTab />}
        {activeTab === 'habits' && <HabitsTab />}
        {activeTab === 'insights' && <InsightsTab />}
        {activeTab === 'order' && <OrderTab />}
      </main>
    </div>
  );
}
