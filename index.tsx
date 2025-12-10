import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ShieldCheck,
  TrendingUp,
  Users,
  Target,
  CheckCircle,
  ArrowRight,
  BarChart,
  Zap,
  X,
  CreditCard,
  Lock,
  ChevronLeft,
  Star,
  Layout,
  MessageCircle,
  Phone,
  PlayCircle,
  Eye,
  EyeOff,
  LogIn,
  Activity,
  PieChart,
  RefreshCw,
  Server,
  MoreHorizontal,
  FileText,
  DollarSign,
  HeartHandshake,
  AlertCircle,
  FileBadge
} from "lucide-react";

// --- BRANDING ---
const Logo = ({ id = "main" }: { id?: string }) => (
  <div className="logo-container">
    <div className="logo-icon" style={{ position: "relative", filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.5))" }}>
      {/* Redesigned Robust/Engineered Logo */}
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
        <defs>
          <linearGradient id={`blueMetal-${id}`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#172554" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#60a5fa" />
          </linearGradient>
          <linearGradient id={`goldMetal-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef3c7" />
            <stop offset="50%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
          <filter id={`innerShadow-${id}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur"/>
            <feOffset dx="1" dy="2"/>
            <feComposite in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1"/>
            <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.4 0"/>
          </filter>
        </defs>

        {/* Outer Mechanical Housing */}
        <circle cx="50" cy="50" r="48" fill="#0f172a" stroke="#334155" strokeWidth="2" />
        
        {/* Mechanical Ticks (Gauge Style) */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <line 
            key={deg}
            x1="50" y1="4" x2="50" y2="8" 
            stroke="#475569" 
            strokeWidth="2" 
            transform={`rotate(${deg} 50 50)`} 
          />
        ))}

        {/* Inner Core Background (Recessed) */}
        <circle cx="50" cy="50" r="38" fill="#020617" stroke="#1e293b" strokeWidth="1" />

        {/* Left Arc (Blue) - Thick & Structural */}
        <path 
          d="M 50 86 A 36 36 0 0 1 50 14" 
          stroke={`url(#blueMetal-${id})`}
          strokeWidth="10" 
          strokeLinecap="butt" 
          fill="none"
        />

        {/* Right Arc (Gold) - Thick & Structural */}
        <path 
          d="M 50 14 A 36 36 0 0 1 50 86" 
          stroke={`url(#goldMetal-${id})`}
          strokeWidth="10" 
          strokeLinecap="butt" 
          fill="none"
        />

        {/* Connectors (Top/Bottom Split) to look like separate machine parts */}
        <rect x="48" y="10" width="4" height="8" fill="#0f172a" rx="1" />
        <rect x="48" y="82" width="4" height="8" fill="#0f172a" rx="1" />

        {/* Growth Arrow (Integrated Sharp) */}
        <path 
          d="M 52 4 L 52 20 L 66 12 Z" 
          fill="#fbbf24" 
          transform="rotate(-5 52 12)"
          stroke="#0f172a"
          strokeWidth="1"
        />

        {/* Text - Heavy Industrial Font */}
        <text 
          x="50" 
          y="61" 
          textAnchor="middle" 
          fontSize="30" 
          fontWeight="900" 
          fill="white" 
          style={{ fontFamily: "'Inter', sans-serif", letterSpacing: "-1px", filter: "drop-shadow(0 2px 2px rgba(0,0,0,0.8))" }}
        >
          CG
        </text>
      </svg>
    </div>
    <span className="logo-text">
      Customer <span className="text-blue">Growth</span>
    </span>
  </div>
);

const Navbar = ({ goHome }: { goHome: () => void }) => (
  <nav style={{ padding: "16px 0", borderBottom: "1px solid #1e293b", position: "sticky", top: 0, background: "rgba(15, 23, 42, 0.9)", backdropFilter: "blur(10px)", zIndex: 100 }}>
    <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div onClick={goHome} style={{ cursor: "pointer" }}>
        <Logo id="navbar" />
      </div>
      <button onClick={goHome} className="text-secondary" style={{ background: "none", border: "none", color: "#94a3b8", fontWeight: "600", fontSize: "0.9rem" }}>
        <span className="desktop-only">Back to Offer</span>
        <span className="mobile-only"><X size={24} /></span>
      </button>
    </div>
  </nav>
);

// --- MODALS & VIEWS ---

// Lead Quality & Terms Modal
const LeadQualityModal = ({ onClose, onRegister }: { onClose: () => void, onRegister: () => void }) => (
  <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.9)", zIndex: 1100, display: "flex", justifyContent: "center", alignItems: "center", padding: "20px" }}>
    <div style={{ background: "#0f172a", width: "100%", maxWidth: "800px", maxHeight: "90vh", overflowY: "auto", borderRadius: "16px", border: "1px solid #334155", position: "relative" }}>
      <button onClick={onClose} style={{ position: "absolute", top: "20px", right: "20px", background: "none", border: "none", color: "#94a3b8", cursor: "pointer", zIndex: 10 }}>
        <X size={24} />
      </button>
      
      <div style={{ padding: "40px 24px" }}>
        <h2 style={{ fontSize: "clamp(1.5rem, 4vw, 2rem)", marginBottom: "10px", textAlign: "center" }}>Lead Quality Policy & Terms</h2>
        <p style={{ textAlign: "center", color: "#94a3b8", marginBottom: "40px" }}>
          Transparent standards. Fair exchanges. No fine print surprises.
        </p>

        <div className="grid-2" style={{ gap: "30px", marginBottom: "40px" }}>
          
          {/* GOOD LEADS */}
          <div style={{ background: "rgba(34, 197, 94, 0.05)", padding: "24px", borderRadius: "12px", border: "1px solid rgba(34, 197, 94, 0.2)" }}>
            <h3 style={{ color: "#4ade80", display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
              <CheckCircle size={24} /> Qualified Criteria
            </h3>
            <p style={{ fontSize: "0.9rem", color: "#cbd5e1", marginBottom: "16px" }}>
              A lead is billable if it meets these standards:
            </p>
            <ul style={{ listStyle: "none", padding: 0, color: "#cbd5e1", fontSize: "0.9rem" }}>
              <li style={{ marginBottom: "12px", display: "flex", gap: "10px" }}>
                <div style={{ width: "6px", height: "6px", background: "#4ade80", borderRadius: "50%", marginTop: "8px", flexShrink: 0 }}></div>
                <span><strong>Age Range:</strong> Strictly between 25 and 55 years old.</span>
              </li>
              <li style={{ marginBottom: "12px", display: "flex", gap: "10px" }}>
                <div style={{ width: "6px", height: "6px", background: "#4ade80", borderRadius: "50%", marginTop: "8px", flexShrink: 0 }}></div>
                <span><strong>Engagement:</strong> Customer shows interest, interacts, or requests information.</span>
              </li>
              <li style={{ marginBottom: "12px", display: "flex", gap: "10px" }}>
                <div style={{ width: "6px", height: "6px", background: "#4ade80", borderRadius: "50%", marginTop: "8px", flexShrink: 0 }}></div>
                <span><strong>Contactable:</strong> Phone connects, agent can speak/consult.</span>
              </li>
              <li style={{ marginBottom: "12px", display: "flex", gap: "10px" }}>
                <div style={{ width: "6px", height: "6px", background: "#4ade80", borderRadius: "50%", marginTop: "8px", flexShrink: 0 }}></div>
                <span><strong>Health:</strong> Insurable status.</span>
              </li>
            </ul>
          </div>

          {/* BAD LEADS */}
          <div style={{ background: "rgba(239, 68, 68, 0.05)", padding: "24px", borderRadius: "12px", border: "1px solid rgba(239, 68, 68, 0.2)" }}>
            <h3 style={{ color: "#f87171", display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
              <AlertCircle size={24} /> Replaceable Criteria
            </h3>
            <p style={{ fontSize: "0.9rem", color: "#cbd5e1", marginBottom: "16px" }}>
              You may request a replacement for:
            </p>
            <ul style={{ listStyle: "none", padding: 0, color: "#cbd5e1", fontSize: "0.9rem" }}>
              <li style={{ marginBottom: "12px", display: "flex", gap: "10px" }}>
                <div style={{ width: "6px", height: "6px", background: "#f87171", borderRadius: "50%", marginTop: "8px", flexShrink: 0 }}></div>
                <span><strong>No Response:</strong> Lead does not answer or is unreachable.</span>
              </li>
              <li style={{ marginBottom: "12px", display: "flex", gap: "10px" }}>
                <div style={{ width: "6px", height: "6px", background: "#f87171", borderRadius: "50%", marginTop: "8px", flexShrink: 0 }}></div>
                <span><strong>Not Interested:</strong> Replies "Stop" or refuses.</span>
              </li>
              <li style={{ marginBottom: "12px", display: "flex", gap: "10px" }}>
                <div style={{ width: "6px", height: "6px", background: "#f87171", borderRadius: "50%", marginTop: "8px", flexShrink: 0 }}></div>
                <span><strong>Disqualified:</strong> Outside age (25-55) or health issues.</span>
              </li>
              <li style={{ marginBottom: "12px", display: "flex", gap: "10px" }}>
                <div style={{ width: "6px", height: "6px", background: "#f87171", borderRadius: "50%", marginTop: "8px", flexShrink: 0 }}></div>
                <span><strong>Bad Data:</strong> Disconnected number or hoax info.</span>
              </li>
            </ul>
          </div>
        </div>

        <div style={{ background: "#1e293b", padding: "24px", borderRadius: "12px", marginBottom: "40px" }}>
          <h3 style={{ marginBottom: "16px", color: "white" }}>Exchange Process</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
             <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
               <div style={{ background: "#334155", color: "white", width: "32px", height: "32px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", flexShrink: 0 }}>1</div>
               <div>
                 <strong style={{ color: "white" }}>Identify</strong>
                 <p style={{ fontSize: "0.9rem", color: "#94a3b8", margin: "4px 0 0 0" }}>If a lead matches "Replaceable Criteria".</p>
               </div>
             </div>
             <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
               <div style={{ background: "#334155", color: "white", width: "32px", height: "32px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", flexShrink: 0 }}>2</div>
               <div>
                 <strong style={{ color: "white" }}>Request</strong>
                 <p style={{ fontSize: "0.9rem", color: "#94a3b8", margin: "4px 0 0 0" }}>Flag in portal. <strong>No explanation needed</strong>.</p>
               </div>
             </div>
             <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
               <div style={{ background: "#334155", color: "white", width: "32px", height: "32px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", flexShrink: 0 }}>3</div>
               <div>
                 <strong style={{ color: "white" }}>Replace</strong>
                 <p style={{ fontSize: "0.9rem", color: "#94a3b8", margin: "4px 0 0 0" }}>Credit applied instantly.</p>
               </div>
             </div>
          </div>
        </div>

        <div style={{ textAlign: "center" }}>
          <button onClick={onRegister} className="btn-primary btn-hover-gold" style={{ width: "100%", maxWidth: "400px", fontSize: "1.1rem" }}>
            I Agree - Start Now
          </button>
          <p style={{ fontSize: "0.85rem", color: "#64748b", marginTop: "16px" }}>
            By clicking above, you acknowledge our policies.
          </p>
        </div>
      </div>
    </div>
  </div>
);

// Detailed Elite Modal
const EliteDetailsModal = ({ onClose, onApply }: { onClose: () => void, onApply: () => void }) => (
  <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.8)", zIndex: 1000, display: "flex", justifyContent: "center", alignItems: "center", padding: "20px" }}>
    <div style={{ background: "#1e293b", width: "100%", maxWidth: "800px", maxHeight: "90vh", overflowY: "auto", borderRadius: "16px", border: "1px solid #334155", position: "relative" }}>
      <button onClick={onClose} style={{ position: "absolute", top: "20px", right: "20px", background: "none", border: "none", color: "#94a3b8", cursor: "pointer", zIndex: 10 }}>
        <X size={24} />
      </button>
      
      <div style={{ padding: "40px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "32px" }}>
          <div style={{ background: "rgba(251, 191, 36, 0.1)", padding: "12px", borderRadius: "12px" }}>
            <Star size={32} className="text-gold" fill="currentColor" />
          </div>
          <div>
            <h2 style={{ fontSize: "clamp(1.5rem, 4vw, 2rem)", margin: 0 }}>Elite Program</h2>
            <p style={{ color: "#94a3b8" }}>Deep Dive: What's inside.</p>
          </div>
        </div>

        <div className="grid-2" style={{ gap: "32px" }}>
          <div>
            <h4 style={{ color: "white", marginBottom: "16px", borderBottom: "1px solid #334155", paddingBottom: "8px" }}>Lead Generation Engine</h4>
            <ul style={{ listStyle: "none", padding: 0, color: "#cbd5e1" }}>
              <li style={{ marginBottom: "12px", display: "flex", gap: "10px" }}><CheckCircle size={18} className="text-gold" style={{flexShrink:0}}/> <strong>400 Leads per Batch</strong></li>
              <li style={{ marginBottom: "12px", display: "flex", gap: "10px" }}><CheckCircle size={18} className="text-gold" style={{flexShrink:0}}/> <strong>Custom Ad Creatives</strong></li>
              <li style={{ marginBottom: "12px", display: "flex", gap: "10px" }}><CheckCircle size={18} className="text-gold" style={{flexShrink:0}}/> <strong>High Intent IUL</strong></li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: "white", marginBottom: "16px", borderBottom: "1px solid #334155", paddingBottom: "8px" }}>Marketing Assistant</h4>
            <ul style={{ listStyle: "none", padding: 0, color: "#cbd5e1" }}>
              <li style={{ marginBottom: "12px", display: "flex", gap: "10px" }}><Users size={18} className="text-blue" style={{flexShrink:0}}/> <strong>Account Monitoring</strong></li>
              <li style={{ marginBottom: "12px", display: "flex", gap: "10px" }}><Users size={18} className="text-blue" style={{flexShrink:0}}/> <strong>Script Doctoring</strong></li>
              <li style={{ marginBottom: "12px", display: "flex", gap: "10px" }}><Users size={18} className="text-blue" style={{flexShrink:0}}/> <strong>Tech Support</strong></li>
            </ul>
          </div>
        </div>

        {/* TRUST-BASED GUARANTEE SECTION */}
        <div style={{ marginTop: "32px", background: "rgba(34, 197, 94, 0.05)", padding: "24px", borderRadius: "12px", border: "1px solid rgba(34, 197, 94, 0.2)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
            <HeartHandshake size={24} color="#4ade80" />
            <h4 style={{ color: "#4ade80", margin: 0 }}>Trust-Based Lead Replacement</h4>
          </div>
          <p style={{ color: "#cbd5e1", fontSize: "0.95rem", marginBottom: "16px", lineHeight: "1.6" }}>
            If a lead does not meet quality standards, you can return it. 
            <strong> No questions asked.</strong>
          </p>
          
          <div className="grid-2" style={{ gap: "16px" }}>
            <div style={{ background: "#0f172a", padding: "16px", borderRadius: "8px" }}>
               <strong style={{ color: "var(--accent-gold)", display: "block", marginBottom: "4px" }}>Yearly Plan</strong>
               <p style={{ fontSize: "0.85rem", color: "#94a3b8", margin: 0 }}>
                 Effective if leads don't work in first <strong>6 months</strong>.
               </p>
            </div>
            <div style={{ background: "#0f172a", padding: "16px", borderRadius: "8px" }}>
               <strong style={{ color: "white", display: "block", marginBottom: "4px" }}>Monthly Plan</strong>
               <p style={{ fontSize: "0.85rem", color: "#94a3b8", margin: 0 }}>
                 Effective after <strong>1 year</strong> of service.
               </p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: "40px", display: "flex", justifyContent: "flex-end" }}>
          <button onClick={onApply} className="btn-primary btn-hover-gold" style={{ width: "100%" }}>
            Select Elite Plan - Start Now
          </button>
        </div>
      </div>
    </div>
  </div>
);

// Checkout Page
const CheckoutPage = ({ initialPlan, goBack, onComplete }: { initialPlan: 'starter' | 'elite', goBack: () => void, onComplete: () => void }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');
  const [selectedPlan, setSelectedPlan] = useState<'starter' | 'elite'>(initialPlan);

  const PRICES = {
    starter: { monthly: 49, yearly: 499 },
    elite: { monthly: 2999, yearly: 31999 }
  };

  const getPricingDisplay = (plan: 'starter' | 'elite') => {
    const planPrices = PRICES[plan];
    const currentPrice = billingCycle === 'monthly' ? planPrices.monthly : planPrices.yearly;
    const annualizedMonthlyPrice = planPrices.monthly * 12;
    const savings = annualizedMonthlyPrice - planPrices.yearly;

    return {
      currentPrice,
      annualizedMonthlyPrice,
      savings,
      formattedPrice: currentPrice.toLocaleString('en-US'),
      formattedOldPrice: annualizedMonthlyPrice.toLocaleString('en-US'),
      formattedSavings: savings.toLocaleString('en-US')
    };
  };

  const currentPlanDetails = getPricingDisplay(selectedPlan);

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", paddingBottom: "80px" }}>
      <Navbar goHome={goBack} />
      
      <div className="container" style={{ maxWidth: "1000px", marginTop: "40px" }}>
        <button onClick={goBack} style={{ display: "flex", alignItems: "center", gap: "8px", background: "none", border: "none", color: "#94a3b8", marginBottom: "24px", fontSize: "1rem" }}>
          <ChevronLeft size={20} /> Back to Offer
        </button>

        <h1 style={{ textAlign: "center", marginBottom: "10px", fontSize: "clamp(2rem, 5vw, 2.5rem)" }}>Complete Registration</h1>
        <p style={{ textAlign: "center", color: "#94a3b8", marginBottom: "40px" }}>Secure your spot in the IUL Growth System</p>

        <div className="grid-2" style={{ gap: "40px", alignItems: "start" }}>
          
          {/* LEFT: Plan Selection */}
          <div>
            <h3 style={{ marginBottom: "20px" }}>1. Select Your Plan</h3>
            
            <div style={{ display: "flex", background: "#1e293b", padding: "4px", borderRadius: "8px", marginBottom: "24px" }}>
              <button 
                onClick={() => setBillingCycle('monthly')}
                style={{ flex: 1, padding: "10px", borderRadius: "6px", background: billingCycle === 'monthly' ? "#334155" : "transparent", color: billingCycle === 'monthly' ? "white" : "#94a3b8", border: "none", fontWeight: "600" }}
              >
                Monthly
              </button>
              <button 
                onClick={() => setBillingCycle('yearly')}
                style={{ flex: 1, padding: "10px", borderRadius: "6px", background: billingCycle === 'yearly' ? "var(--accent-gold)" : "transparent", color: billingCycle === 'yearly' ? "black" : "#94a3b8", border: "none", fontWeight: "600" }}
              >
                Yearly {billingCycle === 'yearly' && <span style={{ fontSize: "0.8rem", marginLeft: "4px" }}>(Save)</span>}
              </button>
            </div>

            {/* STARTER CARD */}
            <div 
              onClick={() => setSelectedPlan('starter')}
              style={{ 
                padding: "24px", 
                borderRadius: "12px", 
                border: selectedPlan === 'starter' ? "2px solid var(--accent-gold)" : "1px solid #334155", 
                background: selectedPlan === 'starter' ? "rgba(251, 191, 36, 0.05)" : "#1e293b",
                marginBottom: "16px",
                cursor: "pointer",
                transition: "all 0.2s"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <h4 style={{ fontSize: "1.2rem", margin: 0 }}>Starter System</h4>
                <div style={{ width: "20px", height: "20px", borderRadius: "50%", border: selectedPlan === 'starter' ? "6px solid var(--accent-gold)" : "2px solid #64748b", background: "transparent" }}></div>
              </div>
              <p style={{ color: "#94a3b8", fontSize: "0.9rem", marginBottom: "12px" }}>100 Leads + CRM Setup</p>
              
              <div style={{ display: "flex", flexDirection: "column" }}>
                 {billingCycle === 'yearly' && (
                  <div style={{ display: "inline-block", alignSelf: "start", background: "#22c55e", color: "black", fontSize: "0.75rem", fontWeight: "bold", padding: "2px 8px", borderRadius: "4px", marginBottom: "4px" }}>
                    SAVE ${getPricingDisplay('starter').formattedSavings}
                  </div>
                 )}
                 <div style={{ fontSize: "1.5rem", fontWeight: "bold", display: "flex", alignItems: "baseline", gap: "10px", flexWrap: "wrap" }}>
                    {billingCycle === 'yearly' && (
                      <span style={{ fontSize: "1rem", color: "#64748b", textDecoration: "line-through", fontWeight: "normal" }}>
                        ${getPricingDisplay('starter').formattedOldPrice}
                      </span>
                    )}
                    <span>${getPricingDisplay('starter').formattedPrice}</span>
                    <span style={{ fontSize: "1rem", fontWeight: "normal", color: "#94a3b8" }}> / {billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                 </div>
              </div>
            </div>

            {/* ELITE CARD */}
            <div 
              onClick={() => setSelectedPlan('elite')}
              style={{ 
                padding: "24px", 
                borderRadius: "12px", 
                border: selectedPlan === 'elite' ? "2px solid var(--accent-gold)" : "1px solid #334155", 
                background: selectedPlan === 'elite' ? "rgba(251, 191, 36, 0.05)" : "#1e293b",
                cursor: "pointer",
                transition: "all 0.2s"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <h4 style={{ fontSize: "1.2rem", margin: 0 }}>Elite Performance</h4>
                <div style={{ width: "20px", height: "20px", borderRadius: "50%", border: selectedPlan === 'elite' ? "6px solid var(--accent-gold)" : "2px solid #64748b", background: "transparent" }}></div>
              </div>
              <p style={{ color: "#94a3b8", fontSize: "0.9rem", marginBottom: "12px" }}>400 Leads + Dedicated Assistant</p>
              
              {selectedPlan === 'elite' && (
                <div style={{ background: "rgba(34, 197, 94, 0.1)", border: "1px solid rgba(34, 197, 94, 0.3)", padding: "10px", borderRadius: "6px", marginBottom: "12px" }}>
                  <div style={{ display: "flex", gap: "8px", alignItems: "center", color: "#4ade80", fontSize: "0.85rem", fontWeight: "bold" }}>
                     <HeartHandshake size={16} />
                     TRUST GUARANTEE:
                  </div>
                  <p style={{ color: "#bbf7d0", fontSize: "0.8rem", margin: "4px 0 0 0" }}>
                    {billingCycle === 'yearly' 
                      ? "Yearly: 'No Questions' lead replacement (6 mo term)."
                      : "Monthly: Eligible for replacement after 1 year."
                    }
                  </p>
                </div>
              )}

              <div style={{ display: "flex", flexDirection: "column" }}>
                 {billingCycle === 'yearly' && (
                  <div style={{ display: "inline-block", alignSelf: "start", background: "#22c55e", color: "black", fontSize: "0.75rem", fontWeight: "bold", padding: "2px 8px", borderRadius: "4px", marginBottom: "4px" }}>
                    SAVE ${getPricingDisplay('elite').formattedSavings}
                  </div>
                 )}

                 <div style={{ fontSize: "1.5rem", fontWeight: "bold", display: "flex", alignItems: "baseline", gap: "10px", flexWrap: "wrap" }}>
                    {billingCycle === 'yearly' && (
                      <span style={{ fontSize: "1rem", color: "#64748b", textDecoration: "line-through", fontWeight: "normal" }}>
                        ${getPricingDisplay('elite').formattedOldPrice}
                      </span>
                    )}
                    <span>${getPricingDisplay('elite').formattedPrice}</span>
                    <span style={{ fontSize: "1rem", fontWeight: "normal", color: "#94a3b8" }}> / {billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                 </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Form */}
          <div style={{ background: "#1e293b", padding: "24px", borderRadius: "16px", border: "1px solid #334155" }}>
            <h3 style={{ marginBottom: "24px" }}>2. Agent Details</h3>
            
            <form onSubmit={(e) => { e.preventDefault(); onComplete(); }}>
              <div style={{ display: "grid", gap: "16px", marginBottom: "32px" }}>
                <div>
                  <label style={{ display: "block", color: "#94a3b8", marginBottom: "8px", fontSize: "0.9rem" }}>Full Name</label>
                  <input required type="text" placeholder="John Doe" style={{ width: "100%", padding: "12px", background: "#0f172a", border: "1px solid #334155", borderRadius: "8px", color: "white" }} />
                </div>
                <div>
                  <label style={{ display: "block", color: "#94a3b8", marginBottom: "8px", fontSize: "0.9rem" }}>Phone Number</label>
                  <input required type="tel" placeholder="(555) 123-4567" style={{ width: "100%", padding: "12px", background: "#0f172a", border: "1px solid #334155", borderRadius: "8px", color: "white" }} />
                </div>
                <div>
                  <label style={{ display: "block", color: "#94a3b8", marginBottom: "8px", fontSize: "0.9rem" }}>Email Address</label>
                  <input required type="email" placeholder="john@insurance.com" style={{ width: "100%", padding: "12px", background: "#0f172a", border: "1px solid #334155", borderRadius: "8px", color: "white" }} />
                </div>
              </div>

              <h3 style={{ marginBottom: "24px" }}>3. Payment</h3>
              
              <div style={{ background: "#0f172a", padding: "16px", borderRadius: "8px", marginBottom: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", border: "1px solid #334155" }}>
                <div>
                  <div style={{ fontWeight: "bold", color: "white" }}>
                    {selectedPlan === 'starter' ? "Starter" : "Elite"}
                  </div>
                  <div style={{ fontSize: "0.85rem", color: "#94a3b8" }}>
                    Billed {billingCycle}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                   {billingCycle === 'yearly' && (
                     <div style={{ fontSize: "0.75rem", color: "#ef4444", textDecoration: "line-through" }}>
                       ${currentPlanDetails.formattedOldPrice}
                     </div>
                   )}
                   <div style={{ fontWeight: "bold", color: "var(--accent-gold)" }}>
                     ${currentPlanDetails.formattedPrice}
                   </div>
                </div>
              </div>

              <div style={{ display: "grid", gap: "16px", marginBottom: "24px" }}>
                <div>
                  <label style={{ display: "block", color: "#94a3b8", marginBottom: "8px", fontSize: "0.9rem" }}>Name on Card</label>
                  <input required type="text" placeholder="John Doe" style={{ width: "100%", padding: "12px", background: "#0f172a", border: "1px solid #334155", borderRadius: "8px", color: "white" }} />
                </div>
                <div>
                  <label style={{ display: "block", color: "#94a3b8", marginBottom: "8px", fontSize: "0.9rem" }}>Card Number</label>
                  <div style={{ position: "relative" }}>
                    <input required type="text" placeholder="0000 0000 0000 0000" style={{ width: "100%", padding: "12px", paddingLeft: "44px", background: "#0f172a", border: "1px solid #334155", borderRadius: "8px", color: "white" }} />
                    <CreditCard size={20} style={{ position: "absolute", left: "12px", top: "12px", color: "#64748b" }} />
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <div>
                    <label style={{ display: "block", color: "#94a3b8", marginBottom: "8px", fontSize: "0.9rem" }}>Expiry</label>
                    <input required type="text" placeholder="MM/YY" style={{ width: "100%", padding: "12px", background: "#0f172a", border: "1px solid #334155", borderRadius: "8px", color: "white" }} />
                  </div>
                  <div>
                    <label style={{ display: "block", color: "#94a3b8", marginBottom: "8px", fontSize: "0.9rem" }}>CVC</label>
                    <input required type="text" placeholder="123" style={{ width: "100%", padding: "12px", background: "#0f172a", border: "1px solid #334155", borderRadius: "8px", color: "white" }} />
                  </div>
                </div>
              </div>

              <div style={{ background: "rgba(59, 130, 246, 0.1)", padding: "16px", borderRadius: "8px", marginBottom: "24px", display: "flex", gap: "12px", alignItems: "center" }}>
                <Lock size={20} className="text-blue" />
                <p style={{ fontSize: "0.85rem", color: "#cbd5e1", margin: 0 }}>Secure 256-bit SSL Payment.</p>
              </div>

              <button type="submit" className="btn-primary" style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span>Pay Now</span>
                <span>${currentPlanDetails.formattedPrice}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

// ... (OnboardingFlow unchanged but good) ...
const OnboardingFlow = ({ onGoToLogin, id="onboarding" }: { onGoToLogin: () => void, id?: string }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [password, setPassword] = useState("");
  
  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: "40px", paddingBottom: "40px" }}>
      <Logo id={id} />
      
      {step === 1 && (
        <div style={{ marginTop: "40px", background: "#1e293b", padding: "40px 24px", borderRadius: "24px", border: "1px solid #334155", maxWidth: "600px", width: "90%", textAlign: "center" }}>
          <div style={{ display: "inline-flex", padding: "20px", background: "rgba(34, 197, 94, 0.2)", borderRadius: "50%", marginBottom: "24px" }}>
            <CheckCircle size={48} className="text-gold" color="#22c55e" />
          </div>
          <h1 style={{ marginBottom: "16px", fontSize: "2rem" }}>Order Successful!</h1>
          <p style={{ fontSize: "1.1rem", color: "#94a3b8", marginBottom: "40px" }}>
            Welcome to the Customer Growth family. Let's secure your account.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} style={{ textAlign: "left" }}>
            <div style={{ marginBottom: "24px" }}>
              <label style={{ display: "block", color: "white", marginBottom: "8px", fontWeight: "bold" }}>Create Password</label>
              <input 
                required 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter a secure password" 
                style={{ width: "100%", padding: "16px", background: "#0f172a", border: "1px solid #334155", borderRadius: "8px", color: "white", fontSize: "1.1rem" }} 
              />
            </div>
            <div style={{ marginBottom: "32px" }}>
              <label style={{ display: "block", color: "white", marginBottom: "8px", fontWeight: "bold" }}>Confirm Password</label>
              <input required type="password" placeholder="Re-enter password" style={{ width: "100%", padding: "16px", background: "#0f172a", border: "1px solid #334155", borderRadius: "8px", color: "white", fontSize: "1.1rem" }} />
            </div>
            <button type="submit" className="btn-primary" style={{ width: "100%" }}>
              Create Account & Verify
            </button>
          </form>
        </div>
      )}

      {step === 2 && (
        <div style={{ marginTop: "40px", width: "100%", maxWidth: "800px", padding: "0 20px" }}>
          <div style={{ background: "#1e293b", borderRadius: "24px", border: "1px solid #334155", overflow: "hidden" }}>
             <div style={{ padding: "30px", textAlign: "center", borderBottom: "1px solid #334155" }}>
                <h2 style={{ fontSize: "2rem", marginBottom: "16px" }}>Welcome Aboard!</h2>
                <p style={{ color: "#94a3b8", fontSize: "1rem" }}>Please watch this short onboarding guide.</p>
             </div>
             
             <div style={{ aspectRatio: "16/9", background: "black", position: "relative", display: "flex", justifyContent: "center", alignItems: "center" }}>
                <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.8))" }}></div>
                <PlayCircle size={64} color="white" style={{ opacity: 0.8, cursor: "pointer" }} />
                <p style={{ position: "absolute", bottom: "20px", left: "20px", color: "white", fontSize: "1rem", fontWeight: "bold" }}>
                  Getting Started: How to Access Your Leads
                </p>
             </div>

             <div style={{ padding: "30px", display: "flex", flexDirection: "column", gap:"20px", alignItems: "center", background: "#0f172a", textAlign: "center" }}>
               <div>
                  <h4 style={{ margin: 0, marginBottom: "8px", fontSize: "1.1rem" }}>Ready to launch?</h4>
                  <p style={{ margin: 0, color: "#94a3b8", fontSize: "0.95rem" }}>Your portal credentials have been generated.</p>
               </div>
               <button onClick={onGoToLogin} className="btn-primary" style={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "center", gap: "12px" }}>
                 Access Login Portal <ArrowRight size={20} />
               </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Professional Login Page
const LoginPage = () => {
  const [showPass, setShowPass] = useState(false);

  return (
    <div style={{ height: "100vh", width: "100vw", background: "#0f172a", display: "flex", overflowX: "hidden" }}>
      
      {/* LEFT: Dashboard Simulation (Desktop Only) */}
      <div 
        className="desktop-only"
        style={{ 
          flex: "1", 
          background: "linear-gradient(145deg, #0f172a 0%, #1e1b4b 100%)", 
          display: "flex", 
          flexDirection: "column", 
          justifyContent: "center", 
          padding: "60px", 
          borderRight: "1px solid #334155",
          position: "relative",
          overflow: "hidden"
        }}
      >
        {/* Background Mesh/Grid */}
        <div style={{ 
          position: "absolute", 
          top: 0, left: 0, right: 0, bottom: 0, 
          backgroundImage: "radial-gradient(#334155 1px, transparent 1px)", 
          backgroundSize: "40px 40px", 
          opacity: 0.1, 
          pointerEvents: "none" 
        }}></div>

        {/* Branding Top */}
        <div style={{ zIndex: 2, marginBottom: "40px" }}>
           <Logo id="login-desktop" />
           <div style={{ marginTop: "120px" }}>
             <h1 style={{ fontSize: "2.8rem", lineHeight: "1.1", maxWidth: "90%", marginBottom: "16px" }}>
               The Command Center for <span className="text-gold">Top Producers.</span>
             </h1>
             <p style={{ fontSize: "1.1rem", color: "#94a3b8", maxWidth: "80%" }}>
               Track every policy from click to close. Manage your pipeline, automate retention, and scale.
             </p>
           </div>
        </div>

        {/* VISUAL: Enhanced Dashboard Simulation */}
        <div style={{ 
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          zIndex: 2,
          paddingRight: "20px",
          transform: "scale(1.05)",
          transformOrigin: "center left"
        }}>
          {/* Top Row: Metrics */}
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "1fr 1fr 1fr", 
            gap: "20px"
          }}>
            {[
              { label: "Active Pipeline", val: "$2.4M", trend: "+12%", color: "#22c55e" },
              { label: "Avg. Commission", val: "$4,250", trend: "High Value", color: "#3b82f6" },
              { label: "Conversion Rate", val: "18.4%", trend: "Top 5%", color: "#fbbf24" }
            ].map((stat, i) => (
              <div key={i} style={{ 
                background: "rgba(30, 41, 59, 0.6)", 
                backdropFilter: "blur(12px)", 
                border: "1px solid rgba(255, 255, 255, 0.05)", 
                borderRadius: "16px", 
                padding: "24px"
              }}>
                <div style={{ fontSize: "0.9rem", color: "#94a3b8", marginBottom: "8px" }}>{stat.label}</div>
                <div style={{ fontSize: "1.75rem", fontWeight: "bold", color: "white", marginBottom: "4px" }}>{stat.val}</div>
                <div style={{ fontSize: "0.85rem", color: stat.color, display: "flex", alignItems: "center", gap: "4px" }}>
                  <TrendingUp size={14} /> {stat.trend}
                </div>
              </div>
            ))}
          </div>

          {/* Middle Row: Pipeline Simulation */}
          <div style={{ 
            background: "rgba(30, 41, 59, 0.6)", 
            backdropFilter: "blur(12px)", 
            border: "1px solid rgba(255, 255, 255, 0.05)", 
            borderRadius: "20px", 
            padding: "32px",
            display: "flex",
            flexDirection: "column"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "24px", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", color: "#cbd5e1", fontWeight: "600", fontSize: "1.1rem" }}>
                 <Layout size={20} className="text-blue" /> Live Pipeline
              </div>
              <div style={{ fontSize: "0.9rem", color: "#94a3b8" }}>Showing: IUL Leads</div>
            </div>

            {/* Kanban Columns */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px" }}>
               {/* Column 1 */}
               <div style={{ background: "rgba(15, 23, 42, 0.5)", borderRadius: "12px", padding: "16px" }}>
                 <div style={{ fontSize: "0.85rem", color: "#94a3b8", marginBottom: "12px", display: "flex", justifyContent: "space-between" }}>
                   <span>NEW LEADS</span> <span style={{ background: "#334155", padding: "0 6px", borderRadius: "4px", fontSize: "0.75rem" }}>12</span>
                 </div>
                 <div style={{ background: "#1e293b", padding: "16px", borderRadius: "8px", border: "1px solid #334155", marginBottom: "12px" }}>
                    <div style={{ fontSize: "0.9rem", fontWeight: "bold", color: "white" }}>Sarah Jenkins</div>
                    <div style={{ fontSize: "0.8rem", color: "#64748b" }}>Added 2m ago</div>
                 </div>
                 <div style={{ background: "#1e293b", padding: "16px", borderRadius: "8px", border: "1px solid #334155" }}>
                    <div style={{ fontSize: "0.9rem", fontWeight: "bold", color: "white" }}>Mike Ross</div>
                    <div style={{ fontSize: "0.8rem", color: "#64748b" }}>Added 15m ago</div>
                 </div>
               </div>
               
               {/* Column 2 */}
               <div style={{ background: "rgba(15, 23, 42, 0.5)", borderRadius: "12px", padding: "16px" }}>
                 <div style={{ fontSize: "0.85rem", color: "#94a3b8", marginBottom: "12px", display: "flex", justifyContent: "space-between" }}>
                   <span>APPOINTMENTS</span> <span style={{ background: "#334155", padding: "0 6px", borderRadius: "4px", fontSize: "0.75rem" }}>4</span>
                 </div>
                 <div style={{ background: "rgba(59, 130, 246, 0.1)", padding: "16px", borderRadius: "8px", border: "1px solid rgba(59, 130, 246, 0.3)" }}>
                    <div style={{ fontSize: "0.9rem", fontWeight: "bold", color: "white" }}>David Miller</div>
                    <div style={{ fontSize: "0.8rem", color: "#93c5fd", display: "flex", gap: "6px", alignItems: "center", marginTop: "4px" }}>
                      <Phone size={12} /> Today, 2:00 PM
                    </div>
                 </div>
               </div>

               {/* Column 3 */}
               <div style={{ background: "rgba(15, 23, 42, 0.5)", borderRadius: "12px", padding: "16px" }}>
                 <div style={{ fontSize: "0.85rem", color: "#94a3b8", marginBottom: "12px", display: "flex", justifyContent: "space-between" }}>
                   <span>APPLICATION</span> <span style={{ background: "#334155", padding: "0 6px", borderRadius: "4px", fontSize: "0.75rem" }}>2</span>
                 </div>
                 <div style={{ background: "rgba(34, 197, 94, 0.1)", padding: "16px", borderRadius: "8px", border: "1px solid rgba(34, 197, 94, 0.3)" }}>
                    <div style={{ fontSize: "0.9rem", fontWeight: "bold", color: "white" }}>Emma Wilson</div>
                    <div style={{ fontSize: "0.8rem", color: "#86efac", display: "flex", gap: "6px", alignItems: "center", marginTop: "4px" }}>
                      <FileText size={12} /> Underwriting
                    </div>
                 </div>
               </div>
            </div>
          </div>
          
          {/* Bottom Row: Detailed Lifecycle Visual */}
          <div style={{ 
            background: "rgba(30, 41, 59, 0.6)", 
            backdropFilter: "blur(12px)", 
            border: "1px solid rgba(255, 255, 255, 0.05)", 
            borderRadius: "20px", 
            padding: "24px",
          }}>
             <div style={{ fontSize: "0.9rem", color: "#94a3b8", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
               <RefreshCw size={16} className="text-gold" /> LIFECYCLE MANAGEMENT VIEW
             </div>
             
             {/* Detailed Timeline */}
             <div style={{ display: "flex", alignItems: "center", position: "relative", padding: "0 10px" }}>
                {/* Connecting Line */}
                <div style={{ position: "absolute", top: "20px", left: "30px", right: "30px", height: "3px", background: "#334155", zIndex: 0 }}></div>
                
                {/* Steps */}
                {[
                  { label: "Lead In", icon: Users, status: "done" },
                  { label: "Auto Nurture", icon: MessageCircle, status: "done" },
                  { label: "Consultation", icon: Phone, status: "active" },
                  { label: "Policy Issue", icon: FileText, status: "pending" },
                  { label: "Renewal", icon: RefreshCw, status: "pending" }
                ].map((step, i) => (
                  <div key={i} style={{ flex: 1, position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
                    <div style={{ 
                      width: "40px", height: "40px", borderRadius: "50%", 
                      background: step.status === "done" ? "var(--accent-blue)" : step.status === "active" ? "var(--accent-gold)" : "#1e293b", 
                      border: step.status === "active" ? "4px solid rgba(251, 191, 36, 0.3)" : "2px solid #334155",
                      display: "flex", justifyContent: "center", alignItems: "center",
                      color: step.status === "pending" ? "#64748b" : "black",
                      boxShadow: step.status === "active" ? "0 0 15px rgba(251, 191, 36, 0.5)" : "none"
                    }}>
                      <step.icon size={18} color={step.status === "pending" ? "currentColor" : (step.status === "done" ? "white" : "black")} />
                    </div>
                    <span style={{ fontSize: "0.8rem", color: step.status === "pending" ? "#64748b" : "white", fontWeight: step.status === "active" ? "bold" : "normal" }}>{step.label}</span>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>

      {/* RIGHT: Login Panel */}
      <div style={{ 
        flex: "1", 
        display: "flex", 
        flexDirection: "column", 
        justifyContent: "center", 
        alignItems: "center", 
        padding: "20px", 
        background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
        position: "relative", 
        minWidth: "320px", 
        width: "100%" 
      }}>
         
         {/* Mobile Logo Visibility */}
         <div className="mobile-only" style={{ marginBottom: "24px" }}>
           <Logo id="login-mobile" />
         </div>

         <div style={{ width: "100%", maxWidth: "480px" }}>
           {/* Card Container */}
           <div style={{ 
             background: "#1e293b", 
             padding: "clamp(24px, 5vw, 48px)", 
             borderRadius: "24px", 
             boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.1)",
             border: "1px solid #334155"
           }}>
             
             <div style={{ textAlign: "center", marginBottom: "40px" }}>
                <h2 style={{ fontSize: "2rem", fontWeight: "bold", margin: "0 0 12px 0" }}>Agent Portal</h2>
                <p style={{ color: "#94a3b8", fontSize: "1rem" }}>Enter your credentials.</p>
             </div>

             <form onSubmit={(e) => e.preventDefault()}>
               <div style={{ marginBottom: "24px" }}>
                 <label style={{ display: "block", color: "white", marginBottom: "8px", fontSize: "0.95rem", fontWeight: "600" }}>Email Address</label>
                 <div style={{ position: "relative" }}>
                   <input type="email" placeholder="name@agency.com" style={{ width: "100%", padding: "16px", paddingLeft: "48px", background: "#0f172a", border: "1px solid #334155", borderRadius: "10px", color: "white", outline: "none", fontSize: "16px", transition: "border-color 0.2s" }} />
                   <Users size={20} style={{ position: "absolute", left: "16px", top: "16px", color: "#64748b" }} />
                 </div>
               </div>
               
               <div style={{ marginBottom: "32px" }}>
                 <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <label style={{ color: "white", fontSize: "0.95rem", fontWeight: "600" }}>Password</label>
                    <a href="#" style={{ color: "var(--accent-blue)", fontSize: "0.9rem", textDecoration: "none" }}>Forgot Password?</a>
                 </div>
                 <div style={{ position: "relative" }}>
                   <input type={showPass ? "text" : "password"} placeholder="Enter your secure password" style={{ width: "100%", padding: "16px", paddingRight: "48px", background: "#0f172a", border: "1px solid #334155", borderRadius: "10px", color: "white", outline: "none", fontSize: "16px", transition: "border-color 0.2s" }} />
                   <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: "16px", top: "16px", background: "none", border: "none", color: "#94a3b8", cursor: "pointer" }}>
                     {showPass ? <EyeOff size={22} /> : <Eye size={22} />}
                   </button>
                 </div>
               </div>
               
               <button className="btn-primary btn-hover-gold" style={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "center", gap: "12px", padding: "18px", fontSize: "1.1rem" }}>
                 <LogIn size={22} /> Access Dashboard
               </button>
             </form>
           </div>

           {/* Security / Help Links */}
           <div style={{ marginTop: "40px", textAlign: "center", display: "flex", flexDirection: "column", gap: "16px", alignItems: "center" }}>
             <div style={{ display: "flex", gap: "32px", color: "#64748b", fontSize: "0.9rem" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}><ShieldCheck size={16} /> 256-bit Encryption</span>
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}><Server size={16} /> 99.9% Uptime</span>
             </div>
             <div style={{ color: "#94a3b8", fontSize: "0.95rem" }}>
               Need help? <a href="mailto:support@customergrowth.com" style={{ color: "var(--accent-gold)", textDecoration: "none" }}>Contact Support</a>
             </div>
           </div>
         </div>
      </div>
    </div>
  );
}


// --- EXISTING SECTIONS (Refined for Mobile) ---

const Hero = ({ onCta, onEliteClick }: { onCta: () => void, onEliteClick: () => void }) => (
  <header className="section" style={{ paddingTop: "clamp(60px, 10vh, 100px)", paddingBottom: "100px", background: "linear-gradient(to bottom, #0f172a, #1e293b)" }}>
    <div className="container text-center">
      <div className="inline-block px-4 py-2 bg-blue-900/30 border border-blue-500/30 rounded-full text-blue-400 font-semibold text-sm mb-6 mobile-spacer">
        For US Life Insurance Agents Selling IUL
      </div>
      <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", maxWidth: "900px", margin: "0 auto 24px" }}>
        Stop Chasing "Dead-End" Leads. <br />
        <span className="text-gold">Start Building a Predictable IUL Empire.</span>
      </h1>
      <p style={{ fontSize: "clamp(1rem, 2vw, 1.25rem)", color: "#94a3b8", maxWidth: "700px", margin: "0 auto 40px" }}>
        The all-in-one marketing assistant & lead system designed to eliminate the "feast or famine" cycle and position you as the authority.
      </p>
      
      <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
        <button onClick={onCta} className="btn-primary btn-hover-gold">
          Get the Starter System
        </button>
        <button onClick={onEliteClick} className="btn-secondary btn-hover-blue">
          View Elite Program
        </button>
      </div>

      <div style={{ marginTop: "60px", display: "flex", justifyContent: "center", gap: "30px", flexWrap: "wrap", color: "#94a3b8" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <CheckCircle size={20} className="text-blue" /> High-Intent Leads
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <CheckCircle size={20} className="text-blue" /> Automated Follow-up
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <CheckCircle size={20} className="text-blue" /> CRM Included
        </div>
      </div>
    </div>
  </header>
);

const PainPoints = () => (
  <section className="section" style={{ backgroundColor: "#0f172a" }}>
    <div className="container">
      <div className="grid-2" style={{ alignItems: "center" }}>
        <div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.5rem)", marginBottom: "24px" }}>The "Old Way" of Selling IUL is Broken.</h2>
          <p style={{ fontSize: "1.1rem", color: "#94a3b8", marginBottom: "32px" }}>
            You got into this business for freedom, but right now, your reality probably looks a lot different.
          </p>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {[
              "Dependent on shared, low-quality leads.",
              "Exhausted by the 'hustle' with no energy to sell.",
              "Invisible in your market with no personal brand.",
              "Unpredictable income month-to-month."
            ].map((item, i) => (
              <li key={i} style={{ marginBottom: "16px", display: "flex", gap: "12px", alignItems: "center", fontSize: "1.1rem" }}>
                <div style={{ background: "rgba(239, 68, 68, 0.2)", padding: "4px", borderRadius: "50%", flexShrink: 0 }}>
                  <TrendingUp size={16} color="#ef4444" style={{ transform: "rotate(180deg)" }} />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div style={{ background: "#1e293b", padding: "32px", borderRadius: "16px", border: "1px solid #334155" }}>
          <h3 style={{ fontSize: "1.5rem", marginBottom: "20px" }}>Imagine a Pipeline That Works <span className="text-gold">For You</span></h3>
          <p style={{ color: "#94a3b8", marginBottom: "20px" }}>
            Picture waking up on Monday to a calendar booked with appointments. These aren't cold leads—they are prospects interested in IUL.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ background: "#0f172a", padding: "16px", borderRadius: "8px", borderLeft: "4px solid var(--accent-gold)" }}>
              <strong>Step 1:</strong> Lead enters system
            </div>
            <div style={{ background: "#0f172a", padding: "16px", borderRadius: "8px", borderLeft: "4px solid var(--accent-gold)" }}>
              <strong>Step 2:</strong> Auto-SMS & Email Nurture
            </div>
            <div style={{ background: "#0f172a", padding: "16px", borderRadius: "8px", borderLeft: "4px solid var(--accent-gold)" }}>
              <strong>Step 3:</strong> Appt Booked on Calendar
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const StarterOffer = ({ onCheckout }: { onCheckout: () => void }) => (
  <section id="starter" className="section" style={{ backgroundColor: "#1e293b" }}>
    <div className="container">
      <div className="text-center" style={{ maxWidth: "800px", margin: "0 auto 60px" }}>
        <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.5rem)", marginBottom: "16px" }}>Step 1: The IUL Growth Starter System</h2>
        <p style={{ fontSize: "1.25rem", color: "#94a3b8" }}>
          The "No-Brainer" entry point. Prove the concept with low risk.
        </p>
      </div>

      <div style={{ background: "#0f172a", borderRadius: "24px", padding: "clamp(24px, 5vw, 40px)", border: "1px solid #334155", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, background: "var(--accent-gold)", color: "black", padding: "8px 24px", fontWeight: "bold", borderBottomLeftRadius: "16px" }}>
          MOST POPULAR
        </div>
        
        <div className="grid-2">
          <div>
            <h3 style={{ fontSize: "2rem", marginBottom: "10px" }}>$49 <span style={{ fontSize: "1rem", color: "#94a3b8", fontWeight: "normal" }}>/ month</span></h3>
            <p style={{ marginBottom: "32px", color: "#94a3b8" }}>Or save with the annual plan ($499/year).</p>
            
            <ul style={{ listStyle: "none", padding: 0, marginBottom: "40px" }}>
              {[
                { icon: Users, text: "100 Pre-Vetted IUL Leads included" },
                { icon: ShieldCheck, text: "Full 'IUL Specialist' GHL CRM Setup" },
                { icon: Zap, text: "Automated SMS & Email Nurture Sequences" },
                { icon: Target, text: "Calendar & Appointment Booking System" },
              ].map((item, i) => (
                <li key={i} style={{ marginBottom: "20px", display: "flex", gap: "16px", alignItems: "center", fontSize: "1.1rem" }}>
                  <item.icon className="text-blue" style={{flexShrink:0}} />
                  {item.text}
                </li>
              ))}
            </ul>
            
            <button onClick={onCheckout} className="btn-primary" style={{ width: "100%" }}>
              Get Instant Access - Start Here
            </button>
            <p style={{ fontSize: "0.875rem", color: "#64748b", marginTop: "16px", textAlign: "center" }}>
              *Results vary. Based on past performance.
            </p>
          </div>
          
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", borderLeft: "1px solid #334155", paddingLeft: "clamp(0px, 40px, 40px)", paddingTop: "20px" }}>
            <h4 style={{ fontSize: "1.25rem", marginBottom: "20px" }}>Why start here?</h4>
            <p style={{ color: "#94a3b8", marginBottom: "20px" }}>
              We know you've been burned by bad vendors. This system allows you to test our quality without a massive monthly retainer.
            </p>
            <div style={{ background: "rgba(59, 130, 246, 0.1)", padding: "24px", borderRadius: "12px", border: "1px solid rgba(59, 130, 246, 0.2)" }}>
              <p style={{ fontWeight: "bold", color: "var(--accent-blue)", marginBottom: "8px" }}>THE MATH IS SIMPLE</p>
              <p style={{ fontSize: "1.1rem" }}>
                100 Leads &rarr; Up to 10 Policies.<br/>
                Even if you only close <strong>ONE</strong> policy, you've covered your cost.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const TransitionSection = () => (
  <section className="section" style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)", borderTop: "1px solid #334155", borderBottom: "1px solid #334155", textAlign: "center" }}>
    <div className="container" style={{ maxWidth: "900px" }}>
      <div style={{ display: "inline-block", background: "rgba(251, 191, 36, 0.1)", color: "var(--accent-gold)", padding: "8px 16px", borderRadius: "50px", fontWeight: "600", marginBottom: "24px", fontSize: "0.9rem", letterSpacing: "1px" }}>
        READY TO DOMINATE?
      </div>
      
      <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: "24px", lineHeight: "1.2" }}>
        The Starter System is the Spark.<br/>
        <span style={{ color: "white" }}>The Elite Program is the Fuel.</span>
      </h2>
      
      <p style={{ fontSize: "1.25rem", color: "#cbd5e1", lineHeight: "1.7", marginBottom: "32px" }}>
        The Starter System proves the concept. But if you want to stop being a "salesperson" and start building a <strong className="text-gold">7-figure enterprise</strong>, you need volume.
      </p>

      {/* Responsive Flex/Stack Container */}
      <div className="flex-mobile-col" style={{ display: "flex", gap: "24px", justifyContent: "center", alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#94a3b8" }}>
          <TrendingUp size={20} className="text-gold" />
          <span>Scale Lead Volume</span>
        </div>
        <div className="desktop-divider" style={{ width: "1px", height: "24px", background: "#475569" }}></div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#94a3b8" }}>
          <ShieldCheck size={20} className="text-gold" />
          <span>Build Authority Brand</span>
        </div>
        <div className="desktop-divider" style={{ width: "1px", height: "24px", background: "#475569" }}></div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#94a3b8" }}>
          <Users size={20} className="text-gold" />
          <span>Dedicated Team</span>
        </div>
      </div>

      <div style={{ marginTop: "40px" }}>
        <ArrowRight size={32} className="text-blue" style={{ transform: "rotate(90deg)" }} />
      </div>
    </div>
  </section>
);

const EliteOffer = ({ onCheckout, onViewDetails }: { onCheckout: () => void, onViewDetails: () => void }) => (
  <section id="elite" className="section" style={{ backgroundColor: "#0f172a" }}>
    <div className="container">
      <div className="text-center" style={{ maxWidth: "800px", margin: "0 auto 60px" }}>
        <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.5rem)", marginBottom: "16px" }}>Step 2: The Elite Performance Engine</h2>
        <p style={{ fontSize: "1.25rem", color: "#94a3b8" }}>
          High-volume lead injections + dedicated marketing assistant support.
        </p>
      </div>

      <div style={{ background: "linear-gradient(to bottom right, #1e293b, #0f172a)", borderRadius: "24px", padding: "3px" }}>
        <div style={{ background: "#0f172a", borderRadius: "21px", padding: "clamp(24px, 5vw, 40px)" }}>
          <div className="grid-2">
            <div>
              <h3 style={{ fontSize: "2rem", marginBottom: "10px", display: "flex", alignItems: "baseline", gap: "10px" }}>
                $2,999 <span style={{ fontSize: "1rem", color: "#94a3b8", fontWeight: "normal" }}>/ month</span>
              </h3>
              <p style={{ marginBottom: "32px", color: "#94a3b8" }}>
                We become your dedicated marketing department.
              </p>

              <div style={{ marginBottom: "32px" }}>
                <h4 style={{ color: "white", marginBottom: "16px", fontSize: "1.1rem" }}>Everything in Starter, PLUS:</h4>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  {[
                    "400 Fresh IUL Leads (Per Campaign Batch)",
                    "Done-For-You Ad Campaign Management",
                    "Dedicated Marketing Assistant Support",
                    "Personal Brand Strategy & Positioning"
                  ].map((item, i) => (
                    <li key={i} style={{ marginBottom: "16px", display: "flex", gap: "12px", alignItems: "center", fontSize: "1.1rem" }}>
                      <CheckCircle size={20} className="text-gold" style={{flexShrink:0}} />
                      {item}
                    </li>
                  ))}
                  <li style={{ marginBottom: "16px", display: "flex", gap: "12px", alignItems: "center", fontSize: "1.1rem" }}>
                    <HeartHandshake size={20} className="text-gold" style={{flexShrink:0}} />
                    <strong>Trust Guarantee:</strong> Lead Replacement.
                  </li>
                </ul>
              </div>

              <div style={{ display: "grid", gap: "16px" }}>
                <button onClick={onCheckout} className="btn-primary btn-hover-gold" style={{ width: "100%", background: "white", color: "black" }}>
                  Apply for Elite Program
                </button>
                <button onClick={onViewDetails} className="btn-secondary btn-hover-blue" style={{ width: "100%" }}>
                  View Program Details
                </button>
              </div>
            </div>

            <div style={{ paddingLeft: "clamp(0px, 40px, 40px)", paddingTop: "20px" }}>
              <h4 style={{ fontSize: "1.25rem", marginBottom: "20px" }}>Performance Trajectory</h4>
              <p style={{ color: "#94a3b8", marginBottom: "24px" }}>
                In the Elite Program, we build a brand that compounds over time.
              </p>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#1e293b", padding: "16px", borderRadius: "8px" }}>
                  <span>Month 1</span>
                  <span className="text-gold font-bold">Up to 4% Close Rate</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#1e293b", padding: "16px", borderRadius: "8px" }}>
                  <span>Month 6</span>
                  <span className="text-gold font-bold">Up to 7% Close Rate</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#1e293b", padding: "16px", borderRadius: "8px", border: "1px solid var(--accent-gold)" }}>
                  <span style={{ fontWeight: "bold" }}>Month 12</span>
                  <span className="text-gold font-bold">Up to 15% Close Rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Comparison = () => (
  <section className="section" style={{ backgroundColor: "#1e293b" }}>
    <div className="container">
      <h2 className="text-center" style={{ marginBottom: "60px" }}>Which Path is Right For You?</h2>
      
      <div style={{ overflowX: "auto", margin: "0 -20px", padding: "0 20px" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "600px" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #334155" }}>
              <th style={{ textAlign: "left", padding: "20px", color: "#94a3b8" }}>Feature</th>
              <th style={{ textAlign: "left", padding: "20px", fontSize: "1.25rem" }}>Starter System</th>
              <th style={{ textAlign: "left", padding: "20px", fontSize: "1.25rem", color: "var(--accent-gold)" }}>Elite Engine</th>
            </tr>
          </thead>
          <tbody>
            {[
              { feat: "Investment", start: "$49 / Month", elite: "$2,999 / Month" },
              { feat: "Lead Volume", start: "100 Leads (One-time)", elite: "400 Leads (Per Batch)" },
              { feat: "Ad Management", start: "None", elite: "Full DFY Management" },
              { feat: "Support", start: "System Only", elite: "Dedicated Assistant" },
              { feat: "Bad Lead Guarantee", start: "-", elite: "Yes (6mo/1yr)" },
              { feat: "Ideal For", start: "New / Testing", elite: "Scaling to 7-Figures" },
            ].map((row, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #334155" }}>
                <td style={{ padding: "20px", fontWeight: "bold" }}>{row.feat}</td>
                <td style={{ padding: "20px" }}>{row.start}</td>
                <td style={{ padding: "20px", color: i === 0 ? "var(--accent-gold)" : "inherit", fontWeight: i === 0 ? "bold" : "normal" }}>{row.elite}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </section>
);

const Footer = ({ onOpenTerms }: { onOpenTerms: () => void }) => (
  <footer style={{ backgroundColor: "#020617", padding: "60px 0", color: "#64748b", fontSize: "0.9rem" }}>
    <div className="container">
      <div className="grid-2" style={{ gap: "60px", marginBottom: "40px" }}>
        <div>
          <h4 style={{ color: "white", fontSize: "1.5rem", marginBottom: "16px" }}>Customer Growth Systems</h4>
          <p>Helping agents stop cold calling and start closing.</p>
        </div>
        <div>
          <h5 style={{ color: "white", marginBottom: "16px" }}>Contact</h5>
          <p>support@customergrowth.com</p>
          <p>1-800-555-0199</p>
          <div style={{ marginTop: "24px" }}>
            <button 
              onClick={onOpenTerms} 
              className="btn-secondary"
              style={{ 
                padding: "10px 20px", 
                fontSize: "0.9rem", 
                display: "inline-flex", 
                gap: "8px", 
                alignItems: "center",
                borderColor: "#334155",
                color: "var(--accent-gold)",
                width: "auto"
              }}
            >
              <FileBadge size={16} /> Lead Quality Policy & Terms
            </button>
          </div>
        </div>
      </div>
      
      <div style={{ borderTop: "1px solid #1e293b", paddingTop: "24px" }}>
        <p style={{ marginBottom: "16px" }}>
          <strong>Disclaimer:</strong> Results vary. No income is guaranteed.
        </p>
        <p>&copy; {new Date().getFullYear()} Customer Growth Systems. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

// --- MAIN APP COMPONENT ---

const App = () => {
  const [view, setView] = useState<'home' | 'checkout' | 'onboarding' | 'login'>('home');
  const [checkoutPlan, setCheckoutPlan] = useState<'starter' | 'elite'>('starter');
  const [showEliteModal, setShowEliteModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);

  const startCheckout = (plan: 'starter' | 'elite') => {
    setCheckoutPlan(plan);
    setView('checkout');
    window.scrollTo(0, 0);
  };

  const openEliteDetails = () => {
    setShowEliteModal(true);
  };

  const closeEliteDetails = () => {
    setShowEliteModal(false);
  };

  const openTerms = () => {
    setShowTermsModal(true);
  };

  const closeTerms = () => {
    setShowTermsModal(false);
  };

  const goHome = () => {
    setView('home');
    window.scrollTo(0, 0);
  };

  const completeOrder = () => {
    setView('onboarding');
    window.scrollTo(0, 0);
  };

  const goToLogin = () => {
    setView('login');
    window.scrollTo(0, 0);
  };

  return (
    <div>
      {/* Branding Overlay for Home View */}
      {view === 'home' && (
         <div style={{ position: "absolute", top: 0, left: 0, right: 0, padding: "20px", zIndex: 50 }}>
           <div className="container">
             <Logo id="home-overlay" />
           </div>
         </div>
      )}

      {/* Main Home View */}
      {view === 'home' && (
        <>
          <Hero onCta={() => startCheckout('starter')} onEliteClick={openEliteDetails} />
          <PainPoints />
          <StarterOffer onCheckout={() => startCheckout('starter')} />
          <TransitionSection />
          <EliteOffer onCheckout={() => startCheckout('elite')} onViewDetails={openEliteDetails} />
          <Comparison />
          <Footer onOpenTerms={openTerms} />
        </>
      )}

      {/* Checkout View */}
      {view === 'checkout' && (
        <CheckoutPage 
          initialPlan={checkoutPlan} 
          goBack={goHome} 
          onComplete={completeOrder}
        />
      )}

      {/* Onboarding View */}
      {view === 'onboarding' && (
        <OnboardingFlow onGoToLogin={goToLogin} id="onboarding" />
      )}

      {/* Login Portal View */}
      {view === 'login' && (
        <LoginPage />
      )}

      {/* Modals */}
      {showEliteModal && (
        <EliteDetailsModal 
          onClose={closeEliteDetails} 
          onApply={() => {
            closeEliteDetails();
            startCheckout('elite');
          }} 
        />
      )}

      {showTermsModal && (
        <LeadQualityModal 
          onClose={closeTerms}
          onRegister={() => {
            closeTerms();
            startCheckout('starter'); 
          }}
        />
      )}
    </div>
  );
};

const root = createRoot(document.getElementById("root")!);
root.render(<App />);