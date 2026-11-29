import React, { useState, useEffect, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { API } from "../config";

const systemUpgrade3DStyles = `
  @keyframes sys3dSceneFloat {
    0%, 100% { transform: perspective(900px) rotateX(4deg) rotateY(-2deg) translateY(0px); }
    50% { transform: perspective(900px) rotateX(6deg) rotateY(2deg) translateY(-5px); }
  }
  @keyframes sys3dHouseBuild {
    0% { transform: perspective(700px) rotateX(8deg) scale(0.95); }
    50% { transform: perspective(700px) rotateX(10deg) rotateY(3deg) scale(1.02); }
    100% { transform: perspective(700px) rotateX(8deg) scale(0.95); }
  }
  @keyframes sys3dRoofDrop {
    0%, 20% { transform: translateY(-28px) rotateX(18deg) scale(0.94); opacity: 0.7; }
    55%, 85% { transform: translateY(0px) rotateX(12deg) scale(1); opacity: 1; }
    100% { transform: translateY(-28px) rotateX(18deg) scale(0.94); opacity: 0.7; }
  }
  @keyframes sys3dPlankSlide {
    0% { transform: translate3d(-45px, 12px, 10px) rotate(-14deg); opacity: 0.35; }
    50% { transform: translate3d(6px, -4px, 24px) rotate(2deg); opacity: 1; }
    100% { transform: translate3d(-45px, 12px, 10px) rotate(-14deg); opacity: 0.35; }
  }
  @keyframes sys3dChopSwingLeft {
    0%, 100% { transform: translate3d(0px, 0px, 20px) rotate(-26deg); }
    50% { transform: translate3d(14px, 6px, 35px) rotate(28deg); }
  }
  @keyframes sys3dChopSwingRight {
    0%, 100% { transform: translate3d(0px, 0px, 20px) rotate(26deg) scaleX(-1); }
    50% { transform: translate3d(-14px, 6px, 35px) rotate(-28deg) scaleX(-1); }
  }
  @keyframes sys3dWorkerBounce {
    0%, 100% { transform: translate3d(0px, 0px, 25px) scale(1); }
    50% { transform: translate3d(0px, -8px, 35px) scale(1.06); }
  }
  @keyframes sys3dWoodChipFly {
    0% { transform: translate3d(0px, 0px, 25px) scale(0.6) rotate(0deg); opacity: 1; }
    100% { transform: translate3d(28px, -26px, 45px) scale(1.1) rotate(140deg); opacity: 0; }
  }
  @keyframes sys3dGlowPulse {
    0%, 100% { box-shadow: 0 0 25px rgba(245, 158, 11, 0.35), inset 0 0 20px rgba(250, 204, 21, 0.12); }
    50% { box-shadow: 0 0 42px rgba(251, 191, 36, 0.65), inset 0 0 28px rgba(250, 204, 21, 0.25); }
  }
`;

function SystemUpgrade3DOverlay() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2147483647,
        background:
          "radial-gradient(circle at 50% 20%, rgba(245, 158, 11, 0.22) 0%, rgba(15, 23, 42, 0.96) 55%, #020617 100%)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "18px",
        overflowY: "auto",
        pointerEvents: "auto"
      }}
    >
      <style>{systemUpgrade3DStyles}</style>

      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "linear-gradient(165deg, #111827 0%, #090d16 100%)",
          border: "2px solid #f59e0b",
          borderRadius: "24px",
          padding: "22px 18px",
          textAlign: "center",
          color: "#ffffff",
          animation: "sys3dGlowPulse 2.6s ease-in-out infinite"
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            background: "rgba(245, 158, 11, 0.18)",
            border: "1px solid rgba(250, 204, 21, 0.55)",
            color: "#fde047",
            padding: "5px 12px",
            borderRadius: "999px",
            fontSize: "11px",
            fontWeight: "800",
            letterSpacing: "0.6px",
            marginBottom: "10px"
          }}
        >
          <span>🪵</span>
          <span>3D SYSTEM UPGRADE IN PROGRESS</span>
        </div>

        <h2
          style={{
            margin: "0 0 6px 0",
            fontSize: "22px",
            fontWeight: "900",
            color: "#fbbf24",
            textShadow: "0 4px 14px rgba(245, 158, 11, 0.35)"
          }}
        >
          system are under maintenance 
        </h2>

        <p
          style={{
            margin: "0 0 16px 0",
            fontSize: "12.5px",
            color: "#cbd5e1",
            lineHeight: "1.5"
          }}
        >
          The system interface/layout and structure are being newly updated Please wait a moment
        </p>

        {/* 3D কাঠ ও কাঠমিস্ত্রি দিয়ে নতুন ঘর বানানোর অ্যানিমেশন সিন */}
        <div
          style={{
            position: "relative",
            height: "215px",
            borderRadius: "18px",
            background:
              "linear-gradient(180deg, #0c192e 0%, #172554 58%, #3b1d0a 58.5%, #78350f 100%)",
            border: "1.5px solid rgba(251, 191, 36, 0.45)",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            animation: "sys3dSceneFloat 4.5s ease-in-out infinite"
          }}
        >
          {/* উড়ন্ত কাঠের কুচি */}
          <span
            style={{
              position: "absolute",
              top: "78px",
              left: "34%",
              fontSize: "14px",
              animation: "sys3dWoodChipFly 1.3s ease-out infinite"
            }}
          >
            🪵
          </span>
          <span
            style={{
              position: "absolute",
              top: "74px",
              right: "34%",
              fontSize: "13px",
              animation: "sys3dWoodChipFly 1.5s ease-out 0.4s infinite"
            }}
          >
            ✨
          </span>

          {/* ৩ডি নতুন সিস্টেম ঘর */}
          <div
            style={{
              position: "relative",
              width: "126px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              zIndex: 3,
              animation: "sys3dHouseBuild 3.2s ease-in-out infinite"
            }}
          >
            {/* ৩ডি ছাদ */}
            <div
              style={{
                width: "0",
                height: "0",
                borderLeft: "72px solid transparent",
                borderRight: "72px solid transparent",
                borderBottom: "46px solid #d97706",
                filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.55))",
                animation: "sys3dRoofDrop 3s ease-in-out infinite"
              }}
            />
            {/* ৩ডি কাঠের দেয়াল ও দরজা */}
            <div
              style={{
                width: "104px",
                height: "66px",
                background:
                  "repeating-linear-gradient(90deg, #92400e 0px, #92400e 14px, #78350f 14px, #78350f 16px)",
                border: "2px solid #fbbf24",
                borderTop: "none",
                borderRadius: "0 0 10px 10px",
                boxShadow: "0 14px 24px rgba(0,0,0,0.65)",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-around",
                padding: "0 10px 6px 10px",
                boxSizing: "border-box"
              }}
            >
              <div
                style={{
                  width: "22px",
                  height: "22px",
                  borderRadius: "4px",
                  background: "#fef08a",
                  border: "1.5px solid #f59e0b",
                  boxShadow: "0 0 10px rgba(254, 240, 138, 0.7)",
                  marginBottom: "14px"
                }}
              />
              <div
                style={{
                  width: "24px",
                  height: "36px",
                  borderRadius: "5px 5px 0 0",
                  background: "#451a03",
                  border: "1.5px solid #fbbf24"
                }}
              />
            </div>
          </div>

          {/* বাম পাশের কাঠমিস্ত্রি ও কুঠার */}
          <div
            style={{
              position: "absolute",
              left: "16px",
              bottom: "16px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              zIndex: 4,
              animation: "sys3dWorkerBounce 1.1s ease-in-out infinite"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
              <span style={{ fontSize: "28px", filter: "drop-shadow(0 6px 8px rgba(0,0,0,0.6))" }}>
                👷‍♂️
              </span>
              <span
                style={{
                  fontSize: "22px",
                  transformOrigin: "bottom left",
                  animation: "sys3dChopSwingLeft 0.9s ease-in-out infinite"
                }}
              >
                🪓
              </span>
            </div>
            <span
              style={{
                fontSize: "9px",
                fontWeight: "800",
                color: "#fef08a",
                background: "rgba(0,0,0,0.55)",
                padding: "2px 6px",
                borderRadius: "6px",
                marginTop: "2px"
              }}
            >
              They are cutting wood.
            </span>
          </div>

          {/* ডান পাশের কাঠমিস্ত্রি ও হাতুড়ি/কুঠার */}
          <div
            style={{
              position: "absolute",
              right: "16px",
              bottom: "16px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              zIndex: 4,
              animation: "sys3dWorkerBounce 1.1s ease-in-out 0.35s infinite"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
              <span
                style={{
                  fontSize: "22px",
                  transformOrigin: "bottom right",
                  animation: "sys3dChopSwingRight 0.9s ease-in-out 0.2s infinite"
                }}
              >
                🔨
              </span>
              <span style={{ fontSize: "28px", filter: "drop-shadow(0 6px 8px rgba(0,0,0,0.6))" }}>
                🧑‍🔧
              </span>
            </div>
            <span
              style={{
                fontSize: "9px",
                fontWeight: "800",
                color: "#fde68a",
                background: "rgba(0,0,0,0.55)",
                padding: "2px 6px",
                borderRadius: "6px",
                marginTop: "2px"
              }}
            >
              Home Update
            </span>
          </div>

          {/* সামনের দিকে স্লাইড হওয়া কাঠের তক্তা */}
          <div
            style={{
              position: "absolute",
              bottom: "6px",
              left: "50%",
              width: "92px",
              height: "12px",
              borderRadius: "4px",
              background: "linear-gradient(90deg, #b45309, #f59e0b, #92400e)",
              border: "1px solid #fde047",
              boxShadow: "0 6px 14px rgba(0,0,0,0.65)",
              animation: "sys3dPlankSlide 2.2s ease-in-out infinite",
              zIndex: 5
            }}
          />
        </div>

        <div
          style={{
            marginTop: "14px",
            padding: "10px 12px",
            borderRadius: "12px",
            background: "rgba(245, 158, 11, 0.1)",
            border: "1px dashed rgba(250, 204, 21, 0.45)",
            fontSize: "11.5px",
            color: "#fef3c7",
            fontWeight: "700"
          }}
        >
          🏠 All features will return to normal once the new system room is completed
        </div>
      </div>
    </div>
  );
}

if (typeof document !== "undefined") {
  const styleSheet = document.createElement("style");
  styleSheet.type = "text/css";
  styleSheet.innerText = `
    @keyframes marquee {
      0% { transform: translateX(100%); }
      100% { transform: translateX(-100%); }
    }
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes popupZoomIn {
      0% { transform: scale(0.7); opacity: 0; }
      100% { transform: scale(1); opacity: 1; }
    }
    @keyframes pulseGlow {
      0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
      70% { box-shadow: 0 0 0 15px rgba(239, 68, 68, 0); }
      100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
    }
  `;
  document.head.appendChild(styleSheet);
}

// 100% BULLETPROOF DATE PARSING FUNCTION
const parseSafeDate = (dateVal) => {
  if (!dateVal) return new Date();
  
  if (dateVal instanceof Date) {
    return isNaN(dateVal.getTime()) ? new Date() : dateVal;
  }

  let numVal = Number(dateVal);
  if (!isNaN(numVal) && typeof dateVal !== "boolean" && String(dateVal).trim() !== "") {
    if (numVal < 10000000000) {
      numVal = numVal * 1000;
    }
    const dFromNum = new Date(numVal);
    if (!isNaN(dFromNum.getTime()) && dFromNum.getFullYear() > 2000) {
      return dFromNum;
    }
  }

  if (typeof dateVal === "string") {
    const trimmed = dateVal.trim();
    const parts = trimmed.split(/[/|-]/);
    if (parts.length === 3) {
      const p1 = parseInt(parts[0], 10);
      const p2 = parseInt(parts[1], 10);
      const p3 = parseInt(parts[2], 10);

      if (p1 > 1900) {
        const d = new Date(p1, p2 - 1, p3);
        if (!isNaN(d.getTime())) return d;
      } 
      else if (p3 > 1900) {
        const d = new Date(p3, p2 - 1, p1);
        if (!isNaN(d.getTime())) return d;
      }
    }

    const parsedStrDate = new Date(trimmed);
    if (!isNaN(parsedStrDate.getTime()) && parsedStrDate.getFullYear() > 2000) {
      return parsedStrDate;
    }
  }

  return new Date();
};

const formatDate = (dateVal) => {
  const d = parseSafeDate(dateVal);
  if (isNaN(d.getTime()) || d.getFullYear() < 2020) return "-";
  return d.toLocaleDateString("en-GB", { timeZone: "Asia/Kolkata" });
};

const formatDateTime = (dateVal) => {
  const d = parseSafeDate(dateVal);
  if (isNaN(d.getTime()) || d.getFullYear() < 2020) return "-";
  return d.toLocaleString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
};

function calculateDailyReturn(amount, tenureMonths, category) {
  let dailyRate = 0;
  let customMonthlyReturn = 0;

  if (category === "beginner") {
    if (amount === 10000) {
      dailyRate = 0.6;
    } else if (amount === 15000) {
      dailyRate = tenureMonths >= 12 ? 0.9 : 0.8;
    } else if (amount === 22500) {
      dailyRate = tenureMonths >= 12 ? 1.0 : 0.9;
    } else if (amount === 30000) {
      dailyRate = tenureMonths >= 12 ? 1.1 : 1.0;
    } else if (amount === 37500) {
      dailyRate = tenureMonths >= 12 ? 1.2 : 1.1;
    } else {
      dailyRate = tenureMonths >= 12 ? 0.9 : 0.8;
    }
  } else if (category === "monthly") {
    if (amount === 7500) {
      customMonthlyReturn = 1500;
    } else if (amount === 15000) {
      customMonthlyReturn = 3000;
    }
  } else if (category === "pro") {
    if (amount === 99999) dailyRate = 2.0;
    else if (amount === 139999) dailyRate = 3.0;
    else if (amount === 189999) dailyRate = 3.5;
    else if (amount === 249999) dailyRate = 4.5;
    else if (amount === 500000) dailyRate = 6.0;
    else dailyRate = 2.0;
  }

  const dailyReturnAmount = category === "monthly" ? customMonthlyReturn / 30 : (amount * dailyRate) / 100;
  return { dailyRate, dailyReturnAmount, customMonthlyReturn };
}

const getTransactionReason = (item) => {
  if (!item) return "-";
  
  const possibleReason = 
    item.rejectReason || 
    item.reason || 
    item.adminNote || 
    item.note || 
    item.message || 
    item.remarks ||
    item.rejectionReason ||
    "";

  if (typeof possibleReason === "string" && possibleReason.trim() !== "") {
    return possibleReason.trim();
  }
  
  if (typeof possibleReason === "object" && possibleReason !== null) {
    return possibleReason.text || possibleReason.msg || possibleReason.reason || JSON.stringify(possibleReason);
  }

  return "-";
};

export default function OneTime() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = localStorage.getItem("email") || "";
  const token = localStorage.getItem("token") || "";

  const getOrGenerateUniqueCode = () => {
    if (user && user.bonusCode) {
      return user.bonusCode;
    }

    const userEmail = email.trim().toLowerCase();
    if (!userEmail) return "ot324556";

    const storedCodeKey = `sm_bonus_code_${userEmail}`;
    let existingCode = localStorage.getItem(storedCodeKey);

    if (!existingCode) {
      const randomSuffix = Math.floor(100000 + Math.random() * 900000);
      existingCode = `ot${randomSuffix}`;
      localStorage.setItem(storedCodeKey, existingCode);
    }

    return existingCode;
  };

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isDownloadingPlan, setIsDownloadingPlan] = useState(false);
  const [showAllHistory, setShowAllHistory] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [showImagePopup, setShowImagePopup] = useState(true);
  const [showTodayOfferPopup, setShowTodayOfferPopup] = useState(true);

  // ⚡ ৭ দিন বাকি থাকলে এক্সপায়ারি ওয়ার্নিং পপআপ স্টেট
  const [showExpiryWarningModal, setShowExpiryWarningModal] = useState(false);
  const [expiryRemainingDays, setExpiryRemainingDays] = useState(null);

  const [showBonusModal, setShowBonusModal] = useState(false);
  const [bonusInputCode, setBonusInputCode] = useState("");
  const [bonusList, setBonusList] = useState([]);

  const [selectedTxn, setSelectedTxn] = useState(null);

  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(true);
  const [history, setHistory] = useState([]);

  const [stats, setStats] = useState({
    totalInvested: 0,
    totalEarnings: 0,
    totalWithdrawn: 0,
    availableBalance: 0
  });

  const [activeInvestment, setActiveInvestment] = useState(null);

  const [showInvestmentModal, setShowInvestmentModal] = useState(false);
  const [category, setCategory] = useState("beginner");
  const [amount, setAmount] = useState(15000);
  const [tenureMonths, setTenureMonths] = useState(9);
  const [customProTenure, setCustomProTenure] = useState("12");
  const [investing, setInvesting] = useState(false);

  const [showAddFundModal, setShowAddFundModal] = useState(false);
  const [showBankModal, setShowBankModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);

  const [withdrawAmountInput, setWithdrawAmountInput] = useState("");
  const [selectedPresetWithdrawAmount, setSelectedPresetWithdrawAmount] = useState(100);

  const [showInvestWithdrawModal, setShowInvestWithdrawModal] = useState(false);
  const [showReinvestModal, setShowReinvestModal] = useState(false);

  const [txnId, setTxnId] = useState("");
  const [screenshot, setScreenshot] = useState(null);
  const [depositing, setDepositing] = useState(false);
  const [razorpayLoading, setRazorpayLoading] = useState(false);
  const [paymentMethodType, setPaymentMethodType] = useState("fiat");

  const [upgradeTimeLeft, setUpgradeTimeLeft] = useState({ hours: 72, minutes: 0, seconds: 0, isFinished: false });

  const [bankForm, setBankForm] = useState({
    accountNumber: "",
    ifsc: "",
    bankName: "",
    holderName: ""
  });

  const [toast, setToast] = useState({ show: false, msg: "", type: "info" });

  const triggerToast = (msg, type = "info") => {
    setToast({ show: true, msg, type });
    setTimeout(() => setToast({ show: false, msg: "", type: "info" }), 3500);
  };

  const COMPANY_WALLET_ADDRESS = "0x53D944eDA838748A92F2c361d2F71cD7EcFc8643";

  const currentWalletBalance = Number(
    stats.availableBalance || user?.otbalance || user?.otBalance || user?.availableBalance || 0
  );

  const mainAmount = Number(amount) || 0;
  const gstRate = paymentMethodType === "fiat" ? 0.02 : 0;
  const gstAmount = Math.round(mainAmount * gstRate);
  const tdsAmount = 0;
  const platformFee = 0;
  const totalAddMoney = mainAmount + gstAmount + tdsAmount + platformFee;

  const beginnerAmounts = [10000, 15000, 22500, 30000, 37500];
  const beginnerTenureOptions = [6, 9, 12, 18, 24];

  const monthlyAmounts = [7500, 15000];
  const monthlyTenureOptions = [6, 9, 12];

  const proAmounts = [99999, 139999, 189999, 249999, 500000];

  const parsedProTenure = Math.max(12, Number(customProTenure) || 12);
  const activeTenureMonths = category === "beginner" ? tenureMonths : (category === "monthly" ? tenureMonths : parsedProTenure);

  const { dailyRate: currentRate, dailyReturnAmount: calculatedDailyReturn, customMonthlyReturn } = useMemo(() => {
    return calculateDailyReturn(amount, activeTenureMonths, category);
  }, [amount, activeTenureMonths, category]);

  const totalDays = activeTenureMonths * 30;
  const totalProfit = category === "monthly" ? customMonthlyReturn * activeTenureMonths : calculatedDailyReturn * totalDays;
  const totalPayout = amount + totalProfit;
  
  const expiryDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + totalDays);
    return formatDate(d);
  }, [totalDays]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  useEffect(() => {
    if (!bonusList || bonusList.length === 0) return;

    let startTime = user?.upgradeStartTime ? new Date(user.upgradeStartTime).getTime() : null;
    
    if (!startTime) {
      startTime = Date.now();
    }

    const interval = setInterval(() => {
      const elapsedMs = Date.now() - startTime;
      const totalMs = 72 * 60 * 60 * 1000;
      const remainingMs = totalMs - elapsedMs;

      if (remainingMs <= 0) {
        setUpgradeTimeLeft({ hours: 0, minutes: 0, seconds: 0, isFinished: true });
        clearInterval(interval);
      } else {
        const hours = Math.floor(remainingMs / (1000 * 60 * 60));
        const minutes = Math.floor((remainingMs % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((remainingMs % (1000 * 60)) / 1000);
        setUpgradeTimeLeft({ hours, minutes, seconds, isFinished: false });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [user, bonusList]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API}/api/onetime/dashboard`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: token
        },
        body: JSON.stringify({ email })
      });

      const data = await res.json();
      if (res.ok) {
        const userData = data.user || {};
        setUser(userData);

        if (data.remainingDays !== undefined && data.remainingDays !== null) {
          const remDays = Number(data.remainingDays);
          if (remDays >= 1 && remDays <= 7) {
            setExpiryRemainingDays(remDays);
            setShowExpiryWarningModal(true);
          }
        }

        const resolvedBonusList = 
          data.bonusList || 
          userData?.bonusList || 
          data.referrals || 
          userData?.referrals || 
          data.referredUsers || 
          userData?.referredUsers || 
          data.bonusUsers || 
          userData?.bonusUsers || 
          [];
        
        setBonusList(Array.isArray(resolvedBonusList) ? resolvedBonusList : []);

        const rawHistory = Array.isArray(data.history)
          ? data.history
          : Array.isArray(data.onetimeHistory)
          ? data.onetimeHistory
          : Array.isArray(userData?.onetimeHistory)
          ? userData.onetimeHistory
          : [];

        const rawEarningsList = Array.isArray(data.earnings)
          ? data.earnings.map((e) => ({ ...e, type: e.type || "Daily Return" }))
          : Array.isArray(userData?.earnings)
          ? userData.earnings.map((e) => ({ ...e, type: e.type || "Daily Return" }))
          : [];

        const rawDeposits = Array.isArray(data.deposits)
          ? data.deposits.map((d) => ({ ...d, type: "Add Fund" }))
          : [];
        const rawWithdrawals = Array.isArray(data.withdrawals)
          ? data.withdrawals.map((w) => ({ ...w, type: "Withdrawal" }))
          : [];
        const rawInvestments = Array.isArray(data.investments)
          ? data.investments.map((i) => ({ ...i, type: "OneTimeInvestment" }))
          : [];

        const combined = [...rawHistory, ...rawEarningsList, ...rawDeposits, ...rawWithdrawals, ...rawInvestments];

        const uniqueMap = new Map();
        combined.forEach((item) => {
          const key = item._id || `${item.type}-${item.createdAt || item.startDate || item.date}-${item.amount}`;
          if (!uniqueMap.has(key)) {
            uniqueMap.set(key, item);
          }
        });

        const sortedHistory = Array.from(uniqueMap.values()).sort((a, b) => {
          const dateA = parseSafeDate(a.createdAt || a.startDate || a.date || a.maturity);
          const dateB = parseSafeDate(b.createdAt || b.startDate || b.date || b.maturity);
          return dateB - dateA;
        });

        setHistory(sortedHistory);

        let calculatedInv = 0;
        let calculatedWd = 0;
        let calculatedEarnings = 0;

        sortedHistory.forEach((item) => {
          const t = (item.type || "").toLowerCase();
          const status = (item.status || "").toLowerCase();
          
          const isAddFund = t.includes("add fund") || t.includes("deposit") || t.includes("add money");
          const isInvestment = t.includes("investment") || t === "onetimeinvestment";
          const isEarning = t.includes("earning") || t.includes("profit") || t.includes("daily return") || t.includes("roi") || t.includes("bonus") || t.includes("return");
          const isValidStatus = status === "active" || status === "completed" || status === "success" || status === "approved" || status === "";

          if (!isAddFund && isInvestment && (status === "active" || status === "completed" || status === "success" || status === "approved")) {
            calculatedInv += Number(item.amount || 0);
          }

          if (t === "withdrawal" && (status === "approved" || status === "accepted" || status === "success")) {
            calculatedWd += Number(item.amount || 0);
          }

          if (isEarning && isValidStatus) {
            calculatedEarnings += Number(item.amount || 0);
          }
        });

        const backendEarnings = Number(
          data.stats?.totalEarnings ?? 
          userData?.oneTimeTotalEarnings ?? 
          userData?.totalEarnings ?? 
          data.totalEarnings ?? 
          0
        );

        const finalTotalEarnings = backendEarnings > 0 ? backendEarnings : calculatedEarnings;

        setStats({
          totalInvested: calculatedInv,
          totalEarnings: finalTotalEarnings,
          totalWithdrawn: calculatedWd,
          availableBalance: Number(userData?.otbalance || userData?.otBalance || 0)
        });

        const active = data.activeInvestment || sortedHistory.find(
          (item) => {
            const t = (item.type || "").toLowerCase();
            const isAddFund = t.includes("add fund") || t.includes("deposit") || t.includes("add money");
            return !isAddFund && (t.includes("investment") || t === "onetimeinvestment") && (item.status || "").toLowerCase() === "active";
          }
        );
        setActiveInvestment(active || null);

        if (userData?.bankDetails) {
          setBankForm(userData.bankDetails);
        }
      } else {
        triggerToast(data.message || "Failed to load dashboard", "error");
      }
    } catch (err) {
      triggerToast("Network error. Please try again.", "error");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefreshPage = async () => {
    setRefreshing(true);
    triggerToast("Refreshing data...", "info");
    await loadDashboardData();
  };

  const handleApplyBonusCode = async () => {
    if (!bonusInputCode) {
      triggerToast("Please enter a bonus code", "error");
      return;
    }
    try {
      const res = await fetch(`${API}/api/onetime/apply-bonus`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: token
        },
        body: JSON.stringify({ email, bonusCode: bonusInputCode })
      });
      const data = await res.json();
      if (res.ok || data.success) {
        triggerToast(data.message || "Bonus Code Applied Successfully!", "success");
        setBonusInputCode("");
        setUser((prev) => ({ ...prev, hasAppliedBonus: true }));
        await loadDashboardData();
      } else {
        triggerToast(data.message || "Invalid or already used bonus code", "error");
      }
    } catch (err) {
      triggerToast("Network error applying bonus code", "error");
    }
  };

  const handleDownloadPlan = () => {
    if (isDownloadingPlan) return;
    setIsDownloadingPlan(true);

    setTimeout(() => {
      const link = document.createElement("a");
      link.href = "/SAVE_MONEY_PRIVATE_LIMITED.pdf";
      link.download = "SAVE_MONEY_PRIVATE_LIMITED.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setIsDownloadingPlan(false);
    }, 1200);
  };

  const handleLogout = async () => {
    try {
      if (email) {
        await fetch(`${API}/logout`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email })
        });
      }
    } catch (err) {
      console.log("Logout backend error:", err);
    } finally {
      localStorage.clear();
      navigate("/login");
      window.location.reload();
    }
  };

  const { calculatedMaturityDate, nextReturnDate, isMatured, investmentDurationDays, activeDailyReturnVal } = useMemo(() => {
    if (!activeInvestment) {
      return { 
        calculatedMaturityDate: "In Progress", 
        nextReturnDate: "-",
        isMatured: false, 
        investmentDurationDays: "180 Days",
        activeDailyReturnVal: 0
      };
    }

    let durationDays = 180;
    if (typeof activeInvestment.durationDays === "number" && activeInvestment.durationDays > 0) {
      durationDays = activeInvestment.durationDays;
    } else if (activeInvestment.tenureMonths) {
      durationDays = Number(activeInvestment.tenureMonths) * 30;
    } else if (typeof activeInvestment.duration === "string") {
      const match = activeInvestment.duration.match(/\d+/);
      if (match) {
        const val = parseInt(match[0], 10);
        durationDays = activeInvestment.duration.toLowerCase().includes("month") ? val * 30 : val;
      }
    }

    let startDateObj = parseSafeDate(activeInvestment.startDate || activeInvestment.createdAt);
    let maturityObj = new Date(startDateObj.getTime());
    maturityObj.setDate(maturityObj.getDate() + durationDays);

    let nextRetObj = new Date();
    const cat = (activeInvestment.category || "beginner").toLowerCase();
    if (cat === "monthly") {
      nextRetObj = new Date(startDateObj.getTime());
      nextRetObj.setDate(nextRetObj.getDate() + 30);
    } else {
      nextRetObj = new Date();
      nextRetObj.setDate(nextRetObj.getDate() + 1);
    }
    if (nextRetObj > maturityObj) {
      nextRetObj = new Date(maturityObj.getTime());
    }

    let returnVal = 0;
    if (activeInvestment.dailyReturn && Number(activeInvestment.dailyReturn) > 0) {
      returnVal = Number(activeInvestment.dailyReturn);
    } else {
      const amt = Number(activeInvestment.amount || 0);
      const tenure = activeInvestment.tenureMonths || (durationDays / 30);
      const calc = calculateDailyReturn(amt, tenure, cat);
      returnVal = cat === "monthly" ? (amt === 7500 ? 3000 : 6000) : calc.dailyReturnAmount;
    }

    const today = new Date();
    const matured = today >= maturityObj;

    return {
      calculatedMaturityDate: formatDate(maturityObj),
      nextReturnDate: formatDate(nextRetObj),
      isMatured: matured,
      investmentDurationDays: `${durationDays} Days`,
      activeDailyReturnVal: returnVal
    };
  }, [activeInvestment]);

  const isInvestmentLocked = useMemo(() => {
    return activeInvestment && !isMatured;
  }, [activeInvestment, isMatured]);

  const dailyReturn = useMemo(() => {
    if (activeInvestment && (activeInvestment.status || "").toLowerCase() === "active" && !isMatured) {
      return activeDailyReturnVal;
    }
    return 0;
  }, [activeInvestment, activeDailyReturnVal, isMatured]);

  const hasWithdrawnToday = useMemo(() => {
    const todayStr = new Date().toDateString();
    return history.some((item) => {
      const typeStr = (item.type || "").toLowerCase();
      const isWithdrawal = typeStr === "withdrawal" || typeStr.includes("withdraw");
      if (!isWithdrawal) return false;

      const itemDate = parseSafeDate(item.createdAt || item.startDate || item.date).toDateString();
      const status = (item.status || "").toLowerCase();

      const isBlocked = ["pending", "approved", "accepted", "success"].includes(status);
      return itemDate === todayStr && isBlocked;
    });
  }, [history]);

  const openInvestmentModal = (cat) => {
    setCategory(cat);
    if (cat === "beginner") {
      setAmount(15000);
      setTenureMonths(9);
    } else if (cat === "monthly") {
      setAmount(7500);
      setTenureMonths(6);
    } else {
      setAmount(99999);
      setCustomProTenure("12");
    }
    setShowInvestmentModal(true);
  };

  const handleStartInvestment = async () => {
    if (isInvestmentLocked) {
      triggerToast("You already have an active investment running.", "error");
      return;
    }

    if (currentWalletBalance < amount) {
      triggerToast(`Insufficient balance! Your wallet balance is ₹${currentWalletBalance}. Please Add Fund first.`, "error");
      return;
    }

    try {
      setInvesting(true);
      const res = await fetch(`${API}/api/onetime/create-investment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: token
        },
        body: JSON.stringify({
          email,
          category,
          amount: Number(amount),
          duration: `${activeTenureMonths} Months`,
          durationDays: totalDays,
          tenureMonths: activeTenureMonths,
          dailyReturn: category === "monthly" ? (Number(amount) === 7500 ? 1500 : 3000) / 30 : calculatedDailyReturn,
          rate: currentRate,
          status: "Active"
        })
      });

      const data = await res.json();
      if (res.ok || data.success) {
        triggerToast("🚀 Investment Started Successfully!", "success");
        setShowInvestmentModal(false);
        await loadDashboardData();
      } else {
        triggerToast(data.message || data.msg || "Failed to create investment", "error");
      }
    } catch (err) {
      triggerToast("Network error creating investment", "error");
    } finally {
      setInvesting(false);
    }
  };

  const handleDepositSubmit = async (e) => {
    e.preventDefault();
    if (!txnId) {
      triggerToast("Please enter Transaction ID / UTR No.", "error");
      return;
    }
    if (!screenshot) {
      triggerToast("Please select payment screenshot", "error");
      return;
    }

    try {
      setDepositing(true);
      const formData = new FormData();
      formData.append("email", email);
      formData.append("amount", totalAddMoney);
      formData.append("transactionId", txnId);
      formData.append("screenshot", screenshot);

      const res = await fetch(`${API}/api/onetime/deposit-request`, {
        method: "POST",
        headers: { authorization: token },
        body: formData
      });

      const data = await res.json();
      if (res.ok || data.success) {
        triggerToast("Deposit request submitted! Status: Pending", "success");
        setShowAddFundModal(false);

        const newPendingDeposit = {
          _id: data.deposit?._id || Date.now().toString(),
          type: "Add Fund",
          amount: Number(totalAddMoney),
          transactionId: txnId,
          status: "Pending",
          createdAt: new Date().toISOString()
        };

        setHistory((prev) => [newPendingDeposit, ...prev]);
        setTxnId("");
        setScreenshot(null);
        await loadDashboardData();
      } else {
        triggerToast(data.message || "Failed to submit deposit", "error");
      }
    } catch (err) {
      triggerToast("Error uploading deposit screenshot", "error");
    } finally {
      setDepositing(false);
    }
  };

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleRazorpayPayment = async () => {
    if (!totalAddMoney || totalAddMoney <= 0) {
      triggerToast("Please select a valid deposit amount", "error");
      return;
    }

    setRazorpayLoading(true);
    const resLoaded = await loadRazorpayScript();
    if (!resLoaded) {
      triggerToast("Razorpay SDK failed to load. Check your internet connection.", "error");
      setRazorpayLoading(false);
      return;
    }

    try {
      const orderRes = await fetch(`${API}/api/onetime/create-razorpay-order`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: token
        },
        body: JSON.stringify({ email, amount: Number(totalAddMoney) })
      });
      const orderData = await orderRes.json();

      if (!orderRes.ok || !orderData.success) {
        triggerToast(orderData.message || "Failed to create Razorpay order", "error");
        setRazorpayLoading(false);
        return;
      }

      const { orderId, keyId, currency } = orderData;

      const options = {
        key: keyId,
        amount: Number(totalAddMoney) * 100,
        currency: currency || "INR",
        name: "Save Money",
        description: "Add Fund to Wallet",
        order_id: orderId,
        retry: { enabled: false },
        timeout: 300,
        modal: {
          escape: true,
          backdropclose: false,
          ondismiss: function () {
            setRazorpayLoading(false);
          }
        },
        handler: async function (response) {
          try {
            const verifyRes = await fetch(`${API}/api/onetime/verify-razorpay-payment`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                authorization: token
              },
              body: JSON.stringify({
                email,
                amount: Number(totalAddMoney),
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature
              })
            });

            const verifyData = await verifyRes.json();
            if (verifyRes.ok && verifyData.success) {
              triggerToast("🎉 Payment Successful! Funds added to wallet.", "success");
              setShowAddFundModal(false);
              await loadDashboardData();
            } else {
              triggerToast(verifyData.message || "Payment verification failed", "error");
            }
          } catch (err) {
            triggerToast("Error verifying payment", "error");
          } finally {
            setRazorpayLoading(false);
          }
        },
        prefill: {
          name: user?.name || "SaveMoney User",
          email: email,
          contact: user?.mobile || user?.phone || ""
        },
        theme: { color: "#f59e0b" }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (err) {
      console.error("Razorpay error:", err);
      triggerToast("Payment initialization failed", "error");
      setRazorpayLoading(false);
    }
  };

  const handleSaveBankDetails = async (e) => {
    e.preventDefault();
    if (!bankForm.accountNumber || !bankForm.ifsc || !bankForm.bankName || !bankForm.holderName) {
      triggerToast("Please fill all bank details", "error");
      return;
    }

    try {
      const res = await fetch(`${API}/api/onetime/add-bank-details`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: token
        },
        body: JSON.stringify({ email, bankDetails: bankForm })
      });

      const data = await res.json();
      if (res.ok) {
        setUser((prev) => ({ ...prev, bankDetails: bankForm }));
        setShowBankModal(false);
        triggerToast("Bank Details Saved!", "success");
        setShowWithdrawModal(true);
      } else {
        triggerToast(data.message || "Failed to save bank details", "error");
      }
    } catch (err) {
      triggerToast("Failed to save bank details", "error");
    }
  };

  const handleWithdrawClick = () => {
    if (!user.bankDetails || !user.bankDetails.accountNumber) {
      setShowBankModal(true);
    } else {
      setShowWithdrawModal(true);
    }
  };

  const handleWithdrawSubmit = async (customAmt = null) => {
    if (hasWithdrawnToday) {
      triggerToast("You have already placed a withdrawal request today!", "error");
      return;
    }

    const isNewSystem = bonusList && bonusList.length > 0 && upgradeTimeLeft.isFinished;
    const requestedGrossAmount = customAmt !== null ? customAmt : (isNewSystem ? selectedPresetWithdrawAmount : (withdrawAmountInput ? Number(withdrawAmountInput) : Number(dailyReturn)));

    if (!requestedGrossAmount || requestedGrossAmount <= 0) {
      triggerToast("Please enter a valid amount to withdraw", "error");
      return;
    }

    if (isNewSystem && (requestedGrossAmount < 100 || requestedGrossAmount > 1000)) {
      triggerToast("Withdrawal amount must be between ₹100 and ₹1000!", "error");
      return;
    }

    if (currentWalletBalance < requestedGrossAmount) {
      triggerToast(`Insufficient Wallet Balance! Your balance is ₹${currentWalletBalance}`, "error");
      return;
    }

    // ⚡ 5% TDS ট্যাক্স ক্যালকুলেশন
    const tdsDeduction = requestedGrossAmount * 0.05;
    const netWithdrawAmount = requestedGrossAmount - tdsDeduction;

    try {
      const res = await fetch(`${API}/api/onetime/withdraw`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: token ? token : ""
        },
        body: JSON.stringify({ 
          email: email.trim().toLowerCase(), 
          amount: Number(netWithdrawAmount),
          grossAmount: Number(requestedGrossAmount),
          tdsAmount: Number(tdsDeduction),
          bankDetails: user.bankDetails || bankForm
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        triggerToast(data.message || "Withdrawal Request Submitted with 5% TDS deduction!", "success");
        setShowWithdrawModal(false);
        setWithdrawAmountInput("");
        await loadDashboardData();
      } else {
        triggerToast(data.message || "Withdrawal Failed", "error");
      }
    } catch (err) {
      console.error("Withdrawal error:", err);
      triggerToast("Network error during withdrawal.", "error");
    }
  };

  const handleWithdrawInvestAmount = async () => {
    if (!activeInvestment) return;

    if (!bonusList || bonusList.length === 0) {
      triggerToast("Minimum 1 referral is required to withdraw principal amount.", "error");
      return;
    }

    if (!user.bankDetails || !user.bankDetails.accountNumber) {
      setShowBankModal(true);
      return;
    }

    try {
      const res = await fetch(`${API}/api/onetime/withdraw`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: token ? token : ""
        },
        body: JSON.stringify({ 
          email: email.trim().toLowerCase(), 
          amount: Number(activeInvestment.amount),
          isInvestAmountWithdrawal: true,
          investmentId: activeInvestment._id || activeInvestment.id,
          bankDetails: user.bankDetails || bankForm
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        triggerToast(data.message || "Invest Amount Withdrawal Request Submitted!", "success");
        setShowInvestWithdrawModal(false);
        await loadDashboardData();
      } else {
        triggerToast(data.message || "Withdrawal Failed", "error");
      }
    } catch (err) {
      console.error("Invest Amount Withdrawal error:", err);
      triggerToast("Network error during withdrawal.", "error");
    }
  };

  const handleConfirmReinvest = async () => {
    if (!activeInvestment) return;

    const reinvestAmount = Number(activeInvestment.amount || 0);
    const cat = activeInvestment.category || category || "beginner";
    const tenure = activeInvestment.tenureMonths || activeTenureMonths || 9;

    try {
      const res = await fetch(`${API}/api/onetime/create-investment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: token
        },
        body: JSON.stringify({
          email,
          category: cat,
          amount: reinvestAmount,
          duration: `${tenure} Months`,
          durationDays: tenure * 30,
          tenureMonths: tenure,
          dailyReturn: cat === "monthly" ? (reinvestAmount === 7500 ? 3000 : 6000) / 30 : (reinvestAmount * currentRate) / 100,
          rate: currentRate,
          status: "Active",
          isReinvest: true 
        })
      });

      const data = await res.json();
      if (res.ok || data.success) {
        triggerToast("🚀 Reinvestment Started Successfully!", "success");
        setShowReinvestModal(false);
        await loadDashboardData();
      } else {
        triggerToast(data.message || "Failed to reinvest", "error");
      }
    } catch (err) {
      triggerToast("Network error during reinvestment", "error");
    }
  };

  const handleShareToWhatsApp = () => {
    if (!selectedTxn) return;

    const txnType = selectedTxn.type ? selectedTxn.type.toUpperCase() : "TRANSACTION DETAILS";
    const amountVal = Number(selectedTxn.amount || 0).toFixed(2);
    const statusVal = selectedTxn.status ? selectedTxn.status.toUpperCase() : "VERIFIED";
    const userName = user?.name || "SaveMoney User";
    const userEmail = email || "N/A";
    const txnIdVal = selectedTxn.transactionId || selectedTxn._id || selectedTxn.id || "N/A";
    const dateTimeVal = formatDateTime(selectedTxn.createdAt || selectedTxn.startDate || selectedTxn.date);
    const rejectReasonVal = getTransactionReason(selectedTxn);

    let message = `*💎 SAVE MONEY - TRANSACTION SLIP*

`;
    message += `📌 *Type:* ${txnType}
`;
    message += `💰 *Amount:* ₹${amountVal}
`;
    message += `🟢 *Status:* ${statusVal}
`;
    message += `👤 *User Name:* ${userName}
`;
    message += `📧 *Email:* ${userEmail}
`;
    message += `🆔 *Transaction ID / UTR:* ${txnIdVal}
`;
    message += `📅 *Date & Time:* ${dateTimeVal}
`;

    if (rejectReasonVal && rejectReasonVal !== "-") {
      message += `⚠️ *Reject Reason:* ${rejectReasonVal}
`;
    }

    message += `
✨ *Premium SaveMoney Asset Management*`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleCopyWallet = () => {
    navigator.clipboard.writeText(COMPANY_WALLET_ADDRESS);
    triggerToast("Wallet Address Copied!", "success");
  };

  const fileUrl = (file) => {
    if (!file) return "";
    return file.startsWith("http") ? file : `${API}/uploads/${file}`;
  };

  const profilePhoto = fileUrl(user?.photo || user?.profilePhoto || user?.avatar || user?.image || "");

  if (loading) {
    return (
      <div style={styles.loadingPage}>
        <SystemUpgrade3DOverlay />
        <div style={{ textAlign: "center" }}>
          <div style={styles.spinner}></div>
          <h3 style={{ color: "#f59e0b", marginTop: "14px", fontSize: "18px", fontWeight: "700" }}>Loading Dashboard...</h3>
        </div>
      </div>
    );
  }

  const displayedHistory = showAllHistory ? history : history.slice(0, 5);

  return (
    <div style={styles.page}>
      <SystemUpgrade3DOverlay />
      {showExpiryWarningModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.kycAlertPopupCard}>
            <div style={styles.kycAlertPulseIcon}>⏳</div>
            
            <h2 style={styles.kycAlertTitle}>
              Plan Expiring Soon! / प्लान समाप्त हो रहा है! / প্ল্যান শেষের পথে!
            </h2>
            
            <div style={styles.kycAlertTextContainer}>
              <p style={styles.kycLangText}>
                <b>English:</b> Your plan expires in {expiryRemainingDays} days. Hurry up and make at least 1 referral, otherwise your daily return bonus will expire!
              </p>
              <p style={styles.kycLangText}>
                <b>हिंदी:</b> आपका प्लान समाप्त होने में {expiryRemainingDays} दिन बाकी हैं। जल्दी से कम से कम 1 रेफरल करें, अन्यथा आपका डेली रिटर्न बोनस समाप्त हो जाएगा!
              </p>
              <p style={styles.kycLangText}>
                <b>বাংলা:</b> আপনার প্ল্যান শেষ হতে আর মাত্র {expiryRemainingDays} দিন বাকি। জলদি মিনিমাম একটা রেফার করে নাও, নাহলে ডেইলি রিটার্ন বোনাস expire হয়ে যাবে!
              </p>
            </div>

            <button 
              style={styles.kycRedirectBtn} 
              onClick={() => setShowExpiryWarningModal(false)}
            >
              Understand & Continue / समझ गया / বুঝেছি ➔
            </button>
          </div>
        </div>
      )}

      {showTodayOfferPopup && (
        <div style={{ ...styles.modalOverlay, zIndex: 100001 }} onClick={() => setShowTodayOfferPopup(false)}>
          <div style={styles.animatedPopupCard} onClick={(e) => e.stopPropagation()}>
            <button style={styles.closeImagePopupBtn} onClick={() => setShowTodayOfferPopup(false)}>✕</button>
            <div style={{
              width: "100%",
              background: "linear-gradient(135deg, #1e1b4b 0%, #090d16 100%)",
              borderRadius: "14px",
              padding: "22px 16px",
              textAlign: "center",
              border: "1px solid rgba(250, 204, 21, 0.4)"
            }}>
              <div style={{
                display: "inline-block",
                background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
                color: "#ffffff",
                fontSize: "11px",
                fontWeight: "900",
                padding: "4px 12px",
                borderRadius: "20px",
                letterSpacing: "0.8px",
                marginBottom: "10px",
                textTransform: "uppercase",
                boxShadow: "0 4px 12px rgba(239, 68, 68, 0.4)"
              }}>
                🔥 Offer Only For Today 🔥
              </div>

              <h2 style={{
                margin: "0 0 12px 0",
                fontSize: "20px",
                fontWeight: "900",
                color: "#facc15",
                lineHeight: "1.3"
              }}>
                Invest ₹5,000 & Get ₹1,500 Monthly Return!
              </h2>

              <div style={{
                background: "rgba(250, 204, 21, 0.1)",
                border: "1px dashed #facc15",
                borderRadius: "10px",
                padding: "12px",
                marginBottom: "6px"
              }}>
                <p style={{
                  margin: 0,
                  fontSize: "13px",
                  color: "#f8fafc",
                  fontWeight: "700",
                  lineHeight: "1.5"
                }}>
                  You must add funds to your wallet and contact your upline to activate this offer.
                </p>
              </div>
            </div>
            <button style={styles.gotItBtn} onClick={() => setShowTodayOfferPopup(false)}>
              Understand & Continue ➔
            </button>
          </div>
        </div>
      )}

      {showImagePopup && (
        <div style={styles.modalOverlay} onClick={() => setShowImagePopup(false)}>
          <div style={styles.animatedPopupCard} onClick={(e) => e.stopPropagation()}>
            <button style={styles.closeImagePopupBtn} onClick={() => setShowImagePopup(false)}>✕</button>
            <img 
              src="/onetime.png" 
              alt="Bonus Rules" 
              style={styles.bonusRulesImage}
              onError={(e) => {
                e.target.src = "https://i.ibb.co/Y4x20Jg/179571.png";
              }}
            />
            <button style={styles.gotItBtn} onClick={() => setShowImagePopup(false)}>
              Understand & Continue ➔
            </button>
          </div>
        </div>
      )}

      <div 
        style={{
          ...styles.drawerOverlay,
          opacity: isDrawerOpen ? 1 : 0,
          visibility: isDrawerOpen ? "visible" : "hidden"
        }} 
        onClick={() => setIsDrawerOpen(false)}
      >
        <div 
          style={{
            ...styles.drawerContainer,
            transform: isDrawerOpen ? "translateX(0)" : "translateX(-100%)"
          }} 
          onClick={(e) => e.stopPropagation()}
        >
          <div style={styles.drawerHeader}>
            <div style={styles.drawerBrand}>
              <div style={styles.drawerLogoWrapper}>
                <img 
                  src={process.env.PUBLIC_URL ? `${process.env.PUBLIC_URL}/logo512.png` : "/logo512.png"} 
                  alt="SM Logo" 
                  style={styles.drawerLogoImg} 
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h3 style={styles.drawerLogoText}>SAVE MONEY</h3>
                <span style={styles.drawerLogoSubtext}>Invest Small, Earn Big</span>
              </div>
            </div>
          </div>

          <div style={styles.drawerScrollArea}>
            <div style={styles.drawerNavList}>
              <button 
                style={{ 
                  ...styles.drawerNavItem, 
                  ...styles.drawerNavDashboard, 
                  ...(location.pathname === "/home" ? styles.drawerNavItemActive : {}) 
                }} 
                onClick={() => { navigate("/home"); setIsDrawerOpen(false); }}
              >
                <span style={styles.drawerNavIcon}>🏠</span>
                <span style={styles.drawerNavText}>Dashboard</span>
              </button>

              <button 
                style={{ 
                  ...styles.drawerNavItem, 
                  ...styles.drawerNavMyInvestment, 
                  ...(location.pathname === "/my-investment" ? styles.drawerNavItemActive : {}) 
                }} 
                onClick={() => { navigate("/my-investment"); setIsDrawerOpen(false); }}
              >
                <span style={styles.drawerNavIcon}>📈</span>
                <span style={styles.drawerNavText}>My Investment</span>
              </button>

              <button 
                style={{ 
                  ...styles.drawerNavItem, 
                  ...styles.drawerNavSaveMoney, 
                  ...(location.pathname === "/save-money" ? styles.drawerNavItemActive : {}) 
                }} 
                onClick={() => { navigate("/save-money"); setIsDrawerOpen(false); }}
              >
                <span style={styles.drawerNavIcon}>💰</span>
                <span style={styles.drawerNavText}>Save Money</span>
              </button>

              <button 
                style={{ 
                  ...styles.drawerNavItem, 
                  ...styles.drawerNavOneTime, 
                  ...(location.pathname === "/one-time" ? styles.drawerNavItemActive : {}) 
                }} 
                onClick={() => { navigate("/one-time"); setIsDrawerOpen(false); }}
              >
                <span style={styles.drawerNavIcon}>⚡</span>
                <span style={styles.drawerNavText}>One Time</span>
              </button>

              <button 
                style={{ 
                  ...styles.drawerNavItem, 
                  ...styles.drawerNavPlan 
                }} 
                onClick={() => { handleDownloadPlan(); setIsDrawerOpen(false); }} 
                disabled={isDownloadingPlan}
              >
                <span style={styles.drawerNavIcon}>{isDownloadingPlan ? "⏳" : "📋"}</span>
                <span style={styles.drawerNavText}>{isDownloadingPlan ? "Downloading..." : "Plan PDF"}</span>
              </button>

              <button 
                style={{ 
                  ...styles.drawerNavItem, 
                  ...styles.drawerNavAddFund, 
                  ...(location.pathname === "/wallet" ? styles.drawerNavItemActive : {}) 
                }} 
                onClick={() => { navigate("/wallet"); setIsDrawerOpen(false); }}
              >
                <span style={styles.drawerNavIcon}>🌐</span>
                <span style={styles.drawerNavText}>Add Fund</span>
              </button>

              <button 
                style={{ 
                  ...styles.drawerNavItem, 
                  ...styles.drawerNavRefer, 
                  ...(location.pathname === "/refer" ? styles.drawerNavItemActive : {}) 
                }} 
                onClick={() => { navigate("/refer"); setIsDrawerOpen(false); }}
              >
                <span style={styles.drawerNavIcon}>👥</span>
                <span style={styles.drawerNavText}>Refer & Earn</span>
              </button>

              <button 
                style={{ 
                  ...styles.drawerNavItem, 
                  ...styles.drawerNavWithdraw, 
                  ...(location.pathname === "/withdraw" ? styles.drawerNavItemActive : {}) 
                }} 
                onClick={() => { navigate("/withdraw"); setIsDrawerOpen(false); }}
              >
                <span style={styles.drawerNavIcon}>➔</span>
                <span style={styles.drawerNavText}>Withdraw</span>
              </button>

              <button 
                style={{ 
                  ...styles.drawerNavItem, 
                  ...styles.drawerNavDailyReward, 
                  ...(location.pathname === "/daily-reward" ? styles.drawerNavItemActive : {}) 
                }} 
                onClick={() => { navigate("/daily-reward"); setIsDrawerOpen(false); }}
              >
                <span style={styles.drawerNavIcon}>🎁</span>
                <span style={styles.drawerNavText}>Daily Reward</span>
              </button>

              <button 
                style={{ 
                  ...styles.drawerNavItem, 
                  ...styles.drawerNavInvestmentAssistant, 
                  ...(location.pathname === "/investment-assistant" ? styles.drawerNavItemActive : {}) 
                }} 
                onClick={() => { navigate("/investment-assistant"); setIsDrawerOpen(false); }}
              >
                <span style={styles.drawerNavIcon}>📊</span>
                <span style={styles.drawerNavText}>Investment Assistance</span>
              </button>

              <button 
                style={{ 
                  ...styles.drawerNavItem, 
                  ...styles.drawerNavSupport, 
                  ...(location.pathname === "/support" ? styles.drawerNavItemActive : {}) 
                }} 
                onClick={() => { navigate("/support"); setIsDrawerOpen(false); }}
              >
                <span style={styles.drawerNavIcon}>🎧</span>
                <span style={styles.drawerNavText}>Support</span>
              </button>

              <button 
                style={{ 
                  ...styles.drawerNavItem, 
                  ...styles.drawerNavProfile, 
                  ...(location.pathname === "/kyc" ? styles.drawerNavItemActive : {}) 
                }} 
                onClick={() => { navigate("/kyc"); setIsDrawerOpen(false); }}
              >
                <span style={styles.drawerNavIcon}>👤</span>
                <span style={styles.drawerNavText}>Profile</span>
              </button>

              <button 
                style={{ 
                  ...styles.drawerNavItem, 
                  ...styles.drawerNavLogout 
                }} 
                onClick={() => { setIsDrawerOpen(false); handleLogout(); }}
              >
                <span style={styles.drawerNavIcon}>🚪</span>
                <span style={styles.drawerNavText}>Logout</span>
              </button>
            </div>
            
            <div style={styles.treePlantOnlyWrapper}>
              <img 
                src="/tree plant.png" 
                alt="Tree Plant" 
                style={styles.treePlantOnlyImg}
                onError={(e) => {
                  if (e.target.src.includes('.png')) {
                    e.target.src = '/tree plant.jpg';
                  }
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <div style={styles.container}>
        {toast.show && (
          <div style={{ ...styles.toast, background: toast.type === "error" ? "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)" : "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)" }}>
            <span style={{ fontSize: "16px" }}>{toast.type === "error" ? "⚠️" : "✅"}</span>
            <span>{toast.msg}</span>
          </div>
        )}

        <header style={styles.header}>
          <div style={styles.headerLeft}>
            <button style={styles.menuButton} onClick={() => setIsDrawerOpen(true)}>
              ☰
            </button>
            <div style={styles.brandTitleGroup}>
              <div style={styles.logoBox}>📈</div>
              <div>
                <h1 style={styles.brandTitle}>Save Money</h1>
                <p style={styles.brandSub}>Invest Smartly & Secure Your Future</p>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <button style={styles.bonusPillBtn} onClick={() => setShowBonusModal(true)}>
              🎁 Bonus <span style={styles.notificationDot}>{bonusList.length}</span>
            </button>

            <button 
              style={styles.refreshIconBtn} 
              onClick={handleRefreshPage} 
              title="Refresh Dashboard"
            >
              <span style={{ display: "inline-block", animation: refreshing ? "spin 1s linear infinite" : "none" }}>🔄</span>
            </button>

            <div style={styles.userProfileCircleBtn}>
              {profilePhoto ? (
                <img 
                  src={profilePhoto} 
                  alt="User Avatar" 
                  style={styles.userAvatarImgOnly} 
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              ) : (
                <div style={styles.userAvatarIconOnly}>👤</div>
              )}
            </div>
          </div>
        </header>

        <div style={styles.updateMarqueeBanner}>
          <div style={styles.updateBadgeBox}>UPDATE 🔥</div>
          <div style={styles.marqueeTextContainer}>
            <div style={styles.marqueeTextContent}>
              If someone's bonus list does not exist after the active investment tenure expires, the daily return amount will expire.
            </div>
          </div>
        </div>

        <div style={styles.heroBanner}>
          <div style={styles.heroLeftContent}>
            <h2 style={styles.heroWelcomeTitle}>
              Welcome Back! 👋
            </h2>
            <div style={styles.heroSubtitle}>
              <strong style={{ color: "#78350f", fontSize: "12px", display: "block", marginBottom: "3px" }}>
                Small steps today lead to
              </strong>
              <span style={{ color: "#451a03", fontWeight: "900", fontSize: "13px" }}>
                a bright financial freedom tomorrow ✨
              </span>
            </div>

            <div style={styles.limitedOfferPill}>
              ⚡ Limited Time Offer: Get High Returns Today!
            </div>

            <div style={styles.heroBadgeRow}>
              <span style={styles.shieldIcon}>🛡️</span>
              <span style={{ fontSize: "10px", color: "#374151", fontWeight: "bold" }}>
                Invest small amounts monthly to unlock high exponential returns
              </span>
            </div>
          </div>
          <div style={styles.heroRightGraphic}>
            <div style={styles.growWealthTag}>Grow Your Wealth</div>
            <div style={styles.graphicCoinsContainer}>🌱💰🔒</div>
          </div>
        </div>

        <section style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statHeader}>
              <div style={{ ...styles.statIconBox, background: "#059669" }}>👛</div>
              <span style={styles.statTitle}>Total Invested</span>
            </div>
            <strong style={styles.statValue}>₹ {Number(stats.totalInvested || 0).toLocaleString("en-IN")}</strong>
            <span style={styles.statGrowthPositive}>↗ +12%</span>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statHeader}>
              <div style={{ ...styles.statIconBox, background: "#d97706" }}>🪙</div>
              <span style={styles.statTitle}>Total Earnings</span>
            </div>
            <strong style={styles.statValue}>₹ {Number(stats.totalEarnings || 0).toLocaleString("en-IN")}</strong>
            <span style={styles.statGrowthPositive}>↗ +18%</span>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statHeader}>
              <div style={{ ...styles.statIconBox, background: "#7c3aed" }}>💼</div>
              <span style={styles.statTitle}>Total Withdraw</span>
            </div>
            <strong style={styles.statValue}>₹ {Number(stats.totalWithdrawn || 0).toLocaleString("en-IN")}</strong>
            <span style={styles.statGrowthPositive}>↗ +16%</span>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statHeader}>
              <div style={{ ...styles.statIconBox, background: "#0284c7" }}>💳</div>
              <span style={styles.statTitle}>Available Balance</span>
            </div>
            <strong style={styles.statValue}>₹ {currentWalletBalance.toLocaleString("en-IN")}</strong>
            <span style={styles.statGrowthPositive}>↗ +5%</span>
          </div>
        </section>

        {activeInvestment && !isMatured && (
          <section style={styles.liveActiveInvestCard}>
            <div style={styles.liveInvestHeader}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={styles.livePulseDot}></span>
                <strong style={{ fontSize: "14px", color: "#facc15", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Active Investment Running ⚡
                </strong>
              </div>
              <span style={styles.activePlanTag}>
                {activeInvestment.category ? activeInvestment.category.toUpperCase() : "ACTIVE PLAN"}
              </span>
            </div>

            <div style={styles.liveInvestDetailsGrid}>
              <div style={styles.liveInvestDetailItem}>
                <span style={styles.liveDetailLabel}>Principal Amount</span>
                <strong style={styles.liveDetailValue}>
                  ₹ {Number(activeInvestment.amount || 0).toLocaleString("en-IN")}
                </strong>
              </div>

              <div style={styles.liveInvestDetailItem}>
                <span style={styles.liveDetailLabel}>Investment Duration</span>
                <strong style={{ ...styles.liveDetailValue, color: "#166534" }}>
                  ⏳ {investmentDurationDays}
                </strong>
              </div>

              <div style={styles.liveInvestDetailItem}>
                <span style={styles.liveDetailLabel}>Return Payout</span>
                <strong style={{ ...styles.liveDetailValue, color: "#16a34a" }}>
                  {activeInvestment.category === "monthly" 
                    ? `₹${activeInvestment.amount === 7500 ? 3000 : 6000} / Month` 
                    : `₹ ${activeDailyReturnVal.toFixed(2)} / day`}
                </strong>
              </div>

              <div style={styles.liveInvestDetailItem}>
                <span style={styles.liveDetailLabel}>Start Date</span>
                <strong style={{ ...styles.liveDetailValue, color: "#1e293b" }}>
                  {formatDate(activeInvestment.startDate || activeInvestment.createdAt)}
                </strong>
              </div>

              <div style={styles.liveInvestDetailItem}>
                <span style={styles.liveDetailLabel}>Next Return Date</span>
                <strong style={{ ...styles.liveDetailValue, color: "#b45309" }}>
                  📅 {nextReturnDate}
                </strong>
              </div>

              <div style={styles.liveInvestDetailItem}>
                <span style={styles.liveDetailLabel}>Maturity Date</span>
                <strong style={{ ...styles.liveDetailValue, color: "#1e3a8a" }}>
                  {calculatedMaturityDate}
                </strong>
              </div>
            </div>
          </section>
        )}

        {activeInvestment && isMatured && (
          <section style={styles.maturedWalletCard}>
            <div style={styles.maturedCardHeader}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "20px" }}>🎉</span>
                <div>
                  <h3 style={{ margin: 0, fontSize: "14px", color: "#facc15", fontWeight: "800" }}>
                    Matured Investment Amount
                  </h3>
                  <p style={{ margin: 0, fontSize: "10px", color: "#cbd5e1" }}>
                    Maturity date ({calculatedMaturityDate}) completed! You can withdraw or reinvest your principal.
                  </p>
                </div>
              </div>
            </div>

            <div style={styles.maturedValueRow}>
              <div>
                <span style={{ fontSize: "11px", color: "#9ca3af" }}>Invest Amount</span>
                <strong style={{ fontSize: "18px", color: "#ffffff", display: "block" }}>
                  ₹ {Number(activeInvestment.amount || 0).toLocaleString("en-IN")}
                </strong>
              </div>
              <div style={{ display: "flex", gap: "6px" }}>
                <button 
                  style={styles.withdrawInvestBtn} 
                  onClick={() => setShowInvestWithdrawModal(true)}
                >
                  Withdraw
                </button>
                <button 
                  style={styles.reinvestBtn} 
                  onClick={() => setShowReinvestModal(true)}
                >
                  Reinvest 🚀
                </button>
              </div>
            </div>
          </section>
        )}

        <section style={styles.dailyReturnCard}>
          <div style={styles.dailyReturnTopRow}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={styles.goldRupee3DBox}>
                <span style={{ fontSize: "22px", fontWeight: "900", color: "#facc15" }}>₹</span>
              </div>
              <div>
                <span style={styles.dailyReturnLabel}>
                  {activeInvestment?.category === "monthly" ? "Monthly Return Payout" : "Return Balance"}
                </span>
                <strong style={styles.dailyReturnAmount}>
                  ₹ {activeInvestment?.category === "monthly" 
                    ? (activeInvestment.amount === 7500 ? 1500 : 3000) 
                    : dailyReturn.toFixed(2)}
                </strong>
                <span style={styles.dailyReturnSubtext}>
                  {activeInvestment?.category === "monthly" ? "(Every 30 Days)" : "(Approx. Per Day)"}
                </span>
              </div>
            </div>

            <div style={styles.growingRightBox}>
              <span style={styles.growingText}>Your Investment is</span>
              <strong style={styles.growingHighlight}>Growing Every Day 📈</strong>
            </div>
          </div>

          <div style={styles.actionPillGrid}>
            <button style={styles.addFundGoldBtn} onClick={() => setShowAddFundModal(true)}>
              <span style={styles.plusIconBg}>+</span>
              <div>
                <strong style={{ display: "block", fontSize: "14px", color: "#000" }}>Add Fund</strong>
                <span style={{ fontSize: "10px", color: "#374151" }}>Grow Your Balance</span>
              </div>
              <span style={{ marginLeft: "auto", color: "#000", fontWeight: "bold" }}>➔</span>
            </button>

            <button style={styles.withdrawGoldBtn} onClick={handleWithdrawClick}>
              <span style={styles.walletIconBgGold}>👛</span>
              <div>
                <strong style={{ display: "block", fontSize: "14px", color: "#000" }}>Withdraw</strong>
                <span style={{ fontSize: "10px", color: "#374151" }}>Get Your Money</span>
              </div>
              <span style={{ marginLeft: "auto", color: "#000", fontWeight: "bold" }}>➔</span>
            </button>
          </div>
        </section>

        <section style={styles.makeInvestmentCard}>
          <div style={styles.makeInvestHeader}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "20px" }}>🌱</span>
              <div>
                <h3 style={{ margin: 0, fontSize: "15px", color: "#fff", fontWeight: "800" }}>Make a New Investment</h3>
                <p style={{ margin: 0, fontSize: "10px", color: "#9ca3af" }}>Choose your plan button to select details in popup</p>
              </div>
            </div>
            <span style={styles.smallStepsTag}>⚡ Select Plan</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>
            <button 
              style={styles.beginnerPlanMainBtn} 
              onClick={() => openInvestmentModal("beginner")}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "4px", justifyContent: "center" }}>
                <span style={{ fontSize: "14px" }}>🌱</span>
                <span style={{ fontSize: "11px", fontWeight: "800" }}>Beginner</span>
              </div>
              <span style={{ fontSize: "8px", opacity: 0.9, marginTop: "2px" }}>Daily Returns ➔</span>
            </button>

            <button 
              style={{
                ...styles.beginnerPlanMainBtn,
                background: "linear-gradient(135deg, #0284c7 0%, #0369a1 100%)",
                border: "1px solid #38bdf8"
              }} 
              onClick={() => openInvestmentModal("monthly")}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "4px", justifyContent: "center" }}>
                <span style={{ fontSize: "14px" }}>📅</span>
                <span style={{ fontSize: "11px", fontWeight: "800" }}>Monthly</span>
              </div>
              <span style={{ fontSize: "8px", opacity: 0.9, marginTop: "2px" }}>30-Day Pay ➔</span>
            </button>

            <button 
              style={styles.proPlanMainBtn} 
              onClick={() => openInvestmentModal("pro")}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "4px", justifyContent: "center" }}>
                <span style={{ fontSize: "14px" }}>👑</span>
                <span style={{ fontSize: "11px", fontWeight: "800" }}>Pro</span>
              </div>
              <span style={{ fontSize: "8px", opacity: 0.9, marginTop: "2px" }}>High Return ➔</span>
            </button>
          </div>
        </section>

        <section style={styles.historyCard}>
          <div style={styles.historyCardHeader}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "18px", color: "#facc15" }}>🔄</span>
              <h3 style={{ margin: 0, fontSize: "14px", color: "#fff", fontWeight: "800" }}>Transaction History</h3>
              <span style={styles.liveUpdatesPill}>Live Updates</span>
            </div>
          </div>

          <div style={styles.tableResponsiveWrapper}>
            <table style={styles.goldTable}>
              <thead>
                <tr>
                  <th style={styles.goldTh}>Date</th>
                  <th style={styles.goldTh}>Type</th>
                  <th style={styles.goldTh}>Amount</th>
                  <th style={styles.goldTh}>Status</th>
                  <th style={styles.goldTh}>Reason</th>
                </tr>
              </thead>
              <tbody>
                {displayedHistory.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={styles.emptyTableTd}>No history found</td>
                  </tr>
                ) : (
                  displayedHistory.map((item, idx) => {
                    const itemTypeRaw = (item.type || "").toLowerCase();
                    const isDeposit = itemTypeRaw.includes("add fund") || itemTypeRaw.includes("deposit") || !!item.transactionId;
                    const isWithdraw = itemTypeRaw.includes("withdraw");
                    const isEarning = itemTypeRaw.includes("earning") || itemTypeRaw.includes("return") || itemTypeRaw.includes("profit") || itemTypeRaw.includes("daily");

                    let displayType = "OneTime";
                    let typeIcon = "🚀";
                    if (isDeposit) {
                      displayType = "Add Fund";
                      typeIcon = "💳";
                    } else if (isWithdraw) {
                      displayType = item.isInvestAmountWithdrawal ? "Invest Principal Wd" : "Withdrawal";
                      typeIcon = "💸";
                    } else if (isEarning || itemTypeRaw.includes("daily return") || itemTypeRaw.includes("profit")) {
                      displayType = "Return";
                      typeIcon = "🪙";
                    } else if (item.duration) {
                      displayType = `${item.duration}`;
                    }

                    const rawStatus = item.status || "Pending";
                    const isSuccess = ["approved", "accepted", "success", "active", "completed"].includes(rawStatus.toLowerCase());
                    const isRejected = ["rejected", "cancelled", "failed"].includes(rawStatus.toLowerCase());
                    const displayStatus = rawStatus.toLowerCase() === "active" ? "Active" : (isSuccess ? "Success" : isRejected ? "Rejected" : "Pending");
                    
                    const actualReason = getTransactionReason(item);

                    return (
                      <tr key={item._id || idx} style={styles.goldTr} onClick={() => setSelectedTxn(item)}>
                        <td style={styles.goldTd}>{formatDate(item.createdAt || item.startDate || item.date)}</td>
                        <td style={styles.goldTd}>
                          <span style={{ marginRight: "4px" }}>{typeIcon}</span> {displayType}
                        </td>
                        <td style={styles.goldTd}>₹ {Number(item.amount || 0).toLocaleString("en-IN")}</td>
                        <td style={styles.goldTd}>
                          <span style={{
                            padding: "2px 8px",
                            borderRadius: "12px",
                            fontSize: "10px",
                            fontWeight: "bold",
                            background: isSuccess ? "rgba(34, 197, 94, 0.2)" : isRejected ? "rgba(239, 68, 68, 0.2)" : "rgba(234, 179, 8, 0.2)",
                            color: isSuccess ? "#4ade80" : isRejected ? "#f87171" : "#facc15",
                            border: `1px solid ${isSuccess ? "#22c55e" : isRejected ? "#ef4444" : "#facc15"}`
                          }}>
                            {isSuccess ? "✓ " : isRejected ? "✕ " : "⏳ "}{displayStatus}
                          </span>
                        </td>
                        <td style={{ ...styles.goldTd, color: isRejected ? "#f87171" : "#9ca3af", fontSize: "10px", fontWeight: isRejected ? "bold" : "normal" }}>
                          {actualReason}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {history.length > 5 && (
            <div style={{ textAlign: "center", marginTop: "12px" }}>
              <button 
                style={styles.viewToggleBtn}
                onClick={() => setShowAllHistory(!showAllHistory)}
              >
                {showAllHistory ? "View Less ▲" : "View More ▼"}
              </button>
            </div>
          )}
        </section>

        <footer style={styles.footerBar}>
          <p style={styles.footerTagline}>
            Small steps, big returns! Build your wealth with <strong style={{ color: "#facc15" }}>SAVE MONEY</strong>! 💚
          </p>
          <div style={styles.footerCopyRow}>
            <span>© 2026 SAVE MONEY. All Rights Reserved.</span>
          </div>
        </footer>
      </div>

      {showInvestmentModal && (
        <div style={styles.modalOverlay} onClick={() => setShowInvestmentModal(false)}>
          <div style={styles.investmentModalCardDark} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "20px" }}>{category === "beginner" ? "🌱" : category === "monthly" ? "📅" : "👑"}</span>
                <h3 style={{ margin: 0, fontSize: "16px", color: "#fff", fontWeight: "800" }}>
                  {category === "beginner" ? "Beginner Investment Plan" : category === "monthly" ? "Monthly Return Plan" : "Pro Investment Plan"}
                </h3>
              </div>
              <button style={styles.closeBtnDark} onClick={() => setShowInvestmentModal(false)}>✕</button>
            </div>

            <div style={styles.categoryTabRow}>
              <button
                style={{
                  ...styles.categoryTabBtn,
                  background: category === "beginner" ? "linear-gradient(135deg, #10b981 0%, #059669 100%)" : "rgba(255,255,255,0.05)",
                  color: category === "beginner" ? "#fff" : "#9ca3af",
                  border: category === "beginner" ? "1px solid #34d399" : "1px solid rgba(255,255,255,0.1)"
                }}
                onClick={() => {
                  setCategory("beginner");
                  setAmount(15000);
                  setTenureMonths(9);
                }}
              >
                Beginner
              </button>
              <button
                style={{
                  ...styles.categoryTabBtn,
                  background: category === "monthly" ? "linear-gradient(135deg, #0284c7 0%, #0369a1 100%)" : "rgba(255,255,255,0.05)",
                  color: category === "monthly" ? "#fff" : "#9ca3af",
                  border: category === "monthly" ? "1px solid #38bdf8" : "1px solid rgba(255,255,255,0.1)"
                }}
                onClick={() => {
                  setCategory("monthly");
                  setAmount(7500);
                  setTenureMonths(6);
                }}
              >
                Monthly 🔥
              </button>
              <button
                style={{
                  ...styles.categoryTabBtn,
                  background: category === "pro" ? "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)" : "rgba(255,255,255,0.05)",
                  color: category === "pro" ? "#000" : "#9ca3af",
                  border: category === "pro" ? "1px solid #facc15" : "1px solid rgba(255,255,255,0.1)"
                }}
                onClick={() => {
                  setCategory("pro");
                  setAmount(99999);
                  setCustomProTenure("12");
                }}
              >
                Pro Plan
              </button>
            </div>

            <div style={{ marginTop: "12px" }}>
              <label style={styles.inputSectionLabel}>Select Amount (Preset)</label>
              <div style={styles.presetChipGrid}>
                {(category === "beginner" ? beginnerAmounts : category === "monthly" ? monthlyAmounts : proAmounts).map((amtVal) => (
                  <button
                    key={amtVal}
                    style={{
                      ...styles.presetChip,
                      background: amount === amtVal ? (category === "monthly" ? "#0284c7" : category === "beginner" ? "#059669" : "#f59e0b") : "rgba(255,255,255,0.05)",
                      color: amount === amtVal ? "#fff" : "#cbd5e1",
                      border: amount === amtVal ? "1.5px solid #facc15" : "1px solid rgba(255,255,255,0.1)"
                    }}
                    onClick={() => setAmount(amtVal)}
                  >
                    ₹{amtVal.toLocaleString("en-IN")}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: "12px" }}>
              <label style={styles.inputSectionLabel}>
                Select Tenure {category === "pro" && "(Min. 12 Months)"}
              </label>

              {category === "beginner" || category === "monthly" ? (
                <div style={styles.presetChipGrid}>
                  {(category === "monthly" ? monthlyTenureOptions : beginnerTenureOptions).map((m) => (
                    <button
                      key={m}
                      style={{
                        ...styles.presetChip,
                        background: tenureMonths === m ? "#0284c7" : "rgba(255,255,255,0.05)",
                        color: tenureMonths === m ? "#fff" : "#cbd5e1",
                        border: tenureMonths === m ? "1.5px solid #38bdf8" : "1px solid rgba(255,255,255,0.1)"
                      }}
                      onClick={() => setTenureMonths(m)}
                    >
                      {m} Months {m >= 12 ? "🔥" : ""}
                    </button>
                  ))}
                </div>
              ) : (
                <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <input
                    type="number"
                    min="12"
                    style={styles.proTenureInput}
                    value={customProTenure}
                    onChange={(e) => setCustomProTenure(e.target.value)}
                    onBlur={() => {
                      if (!customProTenure || Number(customProTenure) < 12) {
                        setCustomProTenure("12");
                      }
                    }}
                  />
                  <span style={{ fontSize: "13px", color: "#facc15", fontWeight: "bold" }}>Months</span>
                </div>
              )}
            </div>

            <div style={styles.calculationSummaryCard}>
              <h4 style={styles.summaryTitle}>📋 Investment Summary Details</h4>

              <div style={styles.summaryGrid}>
                <div style={styles.summaryRow}>
                  <span style={styles.summaryLabel}>Investment Amount:</span>
                  <strong style={styles.summaryValue}>₹{amount.toLocaleString("en-IN")}</strong>
                </div>

                <div style={styles.summaryRow}>
                  <span style={styles.summaryLabel}>Duration:</span>
                  <strong style={{ ...styles.summaryValue, color: "#38bdf8" }}>{totalDays} Days ({activeTenureMonths} Mos)</strong>
                </div>

                <div style={styles.summaryRow}>
                  <span style={styles.summaryLabel}>Return Payout:</span>
                  <strong style={{ ...styles.summaryValue, color: "#4ade80" }}>
                    {category === "monthly" ? `₹${amount === 7500 ? 1500 : 3000} every 30 days` : `₹${calculatedDailyReturn.toFixed(2)} / day`}
                  </strong>
                </div>

                <div style={styles.summaryRow}>
                  <span style={styles.summaryLabel}>Expiry Date:</span>
                  <strong style={{ ...styles.summaryValue, color: "#f472b6" }}>{expiryDate}</strong>
                </div>

                <div style={styles.summaryRow}>
                  <span style={styles.summaryLabel}>Total Profit Return:</span>
                  <strong style={{ ...styles.summaryValue, color: "#4ade80" }}>
                    ₹{totalProfit.toLocaleString("en-IN")}
                  </strong>
                </div>

                <div style={{ ...styles.summaryRow, borderTop: "1px dashed rgba(255,255,255,0.2)", paddingTop: "6px", marginTop: "4px" }}>
                  <span style={{ ...styles.summaryLabel, color: "#facc15", fontWeight: "bold", fontSize: "12px" }}>Total Payout:</span>
                  <strong style={{ color: "#facc15", fontSize: "15px", fontWeight: "900" }}>
                    ₹{totalPayout.toLocaleString("en-IN")}
                  </strong>
                </div>
              </div>

              <button
                style={{
                  ...styles.startInvestmentSubmitBtn,
                  opacity: investing ? 0.6 : 1,
                  cursor: investing ? "not-allowed" : "pointer"
                }}
                onClick={handleStartInvestment}
                disabled={investing}
              >
                {investing ? "Processing..." : "Start Investment 🚀"}
              </button>
            </div>
          </div>
        </div>
      )}

      {showBonusModal && (
        <div style={styles.modalOverlay} onClick={() => setShowBonusModal(false)}>
          <div style={styles.modalCardDark} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h3 style={{ margin: 0, fontSize: "16px", color: "#fff" }}>🎁 Bonus & Referral System</h3>
              <button style={styles.closeBtnDark} onClick={() => setShowBonusModal(false)}>✕</button>
            </div>

            {user?.hasAppliedBonus ? (
              <div style={{ background: "rgba(245, 158, 11, 0.1)", border: "1px solid #f59e0b", padding: "10px", borderRadius: "8px", textAlign: "center", marginBottom: "14px" }}>
                <span style={{ fontSize: "12px", color: "#facc15", fontWeight: "bold" }}>
                  ✅ Bonus Code Already Applied!
                </span>
                <p style={{ fontSize: "10px", color: "#cbd5e1", margin: "4px 0 0 0" }}>
                  You cannot change or apply another bonus code.
                </p>
              </div>
            ) : (
              <div style={{ marginBottom: "14px" }}>
                <label style={styles.labelDark}>Enter Bonus / Referral Code</label>
                <div style={{ display: "flex", gap: "6px", marginTop: "4px" }}>
                  <input 
                    style={{ ...styles.inputModalDark, flex: 1 }} 
                    placeholder="e.g. ot324556" 
                    value={bonusInputCode} 
                    onChange={(e) => setBonusInputCode(e.target.value)} 
                  />
                  <button 
                    style={{ ...styles.goldSubmitBtn, width: "80px", height: "38px" }}
                    onClick={handleApplyBonusCode}
                  >
                    Apply
                  </button>
                </div>
              </div>
            )}

            <div style={{ background: "#040d1a", padding: "10px", borderRadius: "8px", border: "1px dashed #facc15", marginBottom: "14px", textAlign: "center" }}>
              <span style={{ fontSize: "11px", color: "#94a3b8", display: "block" }}>Your Unique Bonus Code</span>
              <strong style={{ fontSize: "16px", color: "#facc15", letterSpacing: "1px" }}>
                {user?.bonusCode || user?.referralCode || getOrGenerateUniqueCode()}
              </strong>
              <button 
                style={{ display: "block", margin: "6px auto 0 auto", background: "transparent", border: "none", color: "#38bdf8", fontSize: "11px", cursor: "pointer", fontWeight: "bold" }}
                onClick={() => {
                  const codeToCopy = user?.bonusCode || user?.referralCode || getOrGenerateUniqueCode();
                  navigator.clipboard.writeText(codeToCopy);
                  triggerToast("Bonus Code Copied!", "success");
                }}
              >
                📋 Copy Code
              </button>
            </div>

            <div>
              <label style={{ ...styles.labelDark, marginBottom: "6px", display: "block" }}>Users Who Used Your Code & Invested</label>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxHeight: "150px", overflowY: "auto" }}>
                {bonusList.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "12px", color: "#94a3b8", fontSize: "11px" }}>No users found yet</div>
                ) : (
                  bonusList.map((item, index) => (
                    <div key={item._id || index} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#040d1a", padding: "8px 10px", borderRadius: "6px", border: "1px solid rgba(255,255,255,0.06)" }}>
                      <div>
                        <strong style={{ fontSize: "12px", color: "#fff", display: "block" }}>{item.name || item.username || item.investorEmail || item.email || "User"}</strong>
                        <span style={{ fontSize: "10px", color: "#94a3b8" }}>Joined: {formatDate(item.createdAt || item.date)}</span>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <span style={{ fontSize: "11px", color: "#facc15", fontWeight: "bold", display: "block" }}>+₹{item.monthlyBonusAmount || 300}</span>
                        <span style={{ fontSize: "9px", padding: "1px 6px", borderRadius: "4px", background: "rgba(245, 158, 11, 0.2)", color: "#facc15", fontWeight: "bold" }}>
                          {item.status || "Success"}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {showWithdrawModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.withdrawModalCardDark}>
            <div style={styles.modalHeader}>
              <h3 style={{ margin: 0, fontSize: "18px", color: "#fff" }}>Withdraw Funds</h3>
              <button style={styles.closeBtnDark} onClick={() => setShowWithdrawModal(false)}>✕</button>
            </div>
            
            <div style={{ ...styles.withdrawBalanceCard, borderColor: currentWalletBalance < dailyReturn ? "#f87171" : "#facc15", marginBottom: "12px" }}>
              <span style={{ fontSize: "12px", color: "#94a3b8" }}>Available Balance</span>
              <strong style={{ fontSize: "22px", color: currentWalletBalance < dailyReturn ? "#f87171" : "#facc15", display: "block" }}>
                ₹ {currentWalletBalance.toLocaleString("en-IN")}
              </strong>
            </div>

            {/* ⚡ TDS Info Box */}
            <div style={{ background: "rgba(245, 158, 11, 0.1)", border: "1px solid rgba(245, 158, 11, 0.4)", padding: "8px 10px", borderRadius: "8px", marginBottom: "12px", textAlign: "center" }}>
              <span style={{ fontSize: "11px", color: "#facc15", fontWeight: "bold" }}>
                ℹ️ Note: 5% TDS Tax will be deducted on withdrawal (e.g. ₹100 withdrawal will give ₹95 after ₹5 TDS deduction).
              </span>
            </div>

            {/* ⚡ Withdrawal Time Info Box */}
            <div style={{ background: "rgba(56, 189, 248, 0.1)", border: "1px solid rgba(56, 189, 248, 0.4)", padding: "8px 10px", borderRadius: "8px", marginBottom: "12px", textAlign: "center" }}>
              <span style={{ fontSize: "11px", color: "#38bdf8", fontWeight: "bold" }}>
                🕒 Note: Withdrawal is only successful within 2 hours between 10 AM to 6 PM.
              </span>
            </div>

            {/* ⚡ Withdrawal Time Info Box */}
            <div style={{ background: "rgba(56, 189, 248, 0.1)", border: "1px solid rgba(56, 189, 248, 0.4)", padding: "8px 10px", borderRadius: "8px", marginBottom: "12px", textAlign: "center" }}>
              <span style={{ fontSize: "11px", color: "#38bdf8", fontWeight: "bold" }}>
                🕒 Note: Withdrawal is only successful within 2 hours between 10 AM to 6 PM.
              </span>
            </div>

            {bonusList && bonusList.length > 0 && !upgradeTimeLeft.isFinished ? (
              <div style={{ background: "rgba(56, 189, 248, 0.15)", border: "1px solid #38bdf8", padding: "14px", borderRadius: "10px", textAlign: "center", margin: "10px 0" }}>
                <span style={{ fontSize: "22px", display: "block", marginBottom: "4px" }}>⏳</span>
                <strong style={{ fontSize: "13px", color: "#38bdf8", display: "block", marginBottom: "4px" }}>
                  Withdrawal System Upgrade in Progress!
                </strong>
                
                <div style={{ background: "#040d1a", border: "1px dashed #facc15", borderRadius: "8px", padding: "8px", margin: "8px 0" }}>
                  <span style={{ fontSize: "10px", color: "#94a3b8", display: "block" }}>Estimated Completion Time Remaining</span>
                  <strong style={{ fontSize: "16px", color: "#facc15", letterSpacing: "1px" }}>
                    {String(upgradeTimeLeft.hours).padStart(2, '0')}h : {String(upgradeTimeLeft.minutes).padStart(2, '0')}m : {String(upgradeTimeLeft.seconds).padStart(2, '0')}s
                  </strong>
                </div>

                <span style={{ fontSize: "10px", color: "#cbd5e1" }}>
                  Withdrawal options will automatically unlock once the system upgrade is completed.
                </span>
              </div>
            ) : bonusList && bonusList.length > 0 && upgradeTimeLeft.isFinished ? (
              <div>
                <p style={{ fontSize: "11px", color: "#facc15", textAlign: "center", marginBottom: "10px", fontWeight: "bold" }}>
                  ⚡ New Upgraded Withdrawal System Active
                </p>
                <label style={styles.inputSectionLabel}>Select Withdrawal Amount (Preset)</label>
                <div style={styles.presetChipGrid}>
                  {[100, 300, 500, 1000].map((amt) => {
                    const tdsDeduction = amt * 0.05;
                    const finalNet = amt - tdsDeduction;
                    return (
                      <button
                        key={amt}
                        style={{
                          ...styles.presetChip,
                          flex: "1 1 40%",
                          padding: "10px",
                          textAlign: "center",
                          background: selectedPresetWithdrawAmount === amt ? "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)" : "#0f2138",
                          color: selectedPresetWithdrawAmount === amt ? "#000" : "#fff",
                          border: selectedPresetWithdrawAmount === amt ? "1.5px solid #facc15" : "1px solid #334155"
                        }}
                        onClick={() => {
                          setSelectedPresetWithdrawAmount(amt);
                          setWithdrawAmountInput(amt.toString());
                        }}
                      >
                        ₹{amt} <span style={{ fontSize: "9px", display: "block", opacity: 0.8 }}>(Net: ₹{finalNet})</span>
                      </button>
                    );
                  })}
                </div>

                <div style={{ marginTop: "12px" }}>
                  <label style={styles.inputSectionLabel}>Or Edit Withdrawal Amount (Min ₹100 upto ₹1000)</label>
                  <input
                    type="number"
                    min="100"
                    max="1000"
                    style={styles.inputModalDark}
                    placeholder="Enter amount (100 - 1000)"
                    value={withdrawAmountInput}
                    onChange={(e) => {
                      const val = e.target.value;
                      setWithdrawAmountInput(val);
                      if (val && !isNaN(val)) {
                        setSelectedPresetWithdrawAmount(Number(val));
                      }
                    }}
                  />
                </div>

                {(() => {
                  const currentAmt = Number(withdrawAmountInput || selectedPresetWithdrawAmount) || 0;
                  const tdsDeduction = currentAmt * 0.05;
                  const finalNet = currentAmt - tdsDeduction;
                  const isInvalid = currentAmt < 100 || currentAmt > 1000;

                  return (
                    <>
                      <div style={{ background: "#040d1a", padding: "8px", borderRadius: "8px", margin: "10px 0", border: "1px solid #1e293b", fontSize: "11px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", color: "#94a3b8" }}>
                          <span>Requested:</span>
                          <span style={{ color: "#fff" }}>₹{currentAmt}</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", color: "#f87171" }}>
                          <span>5% TDS Tax:</span>
                          <span>- ₹{tdsDeduction.toFixed(2)}</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", color: "#4ade80", fontWeight: "bold", marginTop: "4px", borderTop: "1px dashed #334155", paddingTop: "4px" }}>
                          <span>You Will Get:</span>
                          <span>₹{finalNet.toFixed(2)}</span>
                        </div>
                      </div>

                      {isInvalid && (
                        <p style={{ fontSize: "10px", color: "#f87171", textAlign: "center", margin: "4px 0" }}>
                          ⚠️ Amount must be between ₹100 and ₹1000!
                        </p>
                      )}

                      <button
                        style={{
                          ...styles.goldSubmitBtn,
                          marginTop: "10px",
                          background: (currentWalletBalance < currentAmt || hasWithdrawnToday || isInvalid) ? "#334155" : "linear-gradient(135deg, #fef08a 0%, #f59e0b 100%)"
                        }}
                        onClick={() => handleWithdrawSubmit(currentAmt)}
                        disabled={currentWalletBalance < currentAmt || hasWithdrawnToday || isInvalid}
                      >
                        {hasWithdrawnToday ? "Already Requested Today" : `Confirm Withdraw ₹${currentAmt}`}
                      </button>
                    </>
                  );
                })()}
              </div>
            ) : (
              <>
                <p style={{ fontSize: "12px", color: "#cbd5e1", textAlign: "center", marginBottom: "6px" }}>
                  Withdraw Return: <strong style={{ color: "#facc15" }}>₹{dailyReturn.toFixed(2)}</strong>
                </p>
                <div style={{ background: "#040d1a", padding: "8px", borderRadius: "8px", margin: "8px 0", border: "1px solid #1e293b", fontSize: "11px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "#94a3b8" }}>
                    <span>Gross Amount:</span>
                    <span style={{ color: "#fff" }}>₹{dailyReturn.toFixed(2)}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "#f87171" }}>
                    <span>5% TDS Tax:</span>
                    <span>- ₹{(dailyReturn * 0.05).toFixed(2)}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "#4ade80", fontWeight: "bold", marginTop: "4px", borderTop: "1px dashed #334155", paddingTop: "4px" }}>
                    <span>Net Transfer Amount:</span>
                    <span>₹{(dailyReturn * 0.95).toFixed(2)}</span>
                  </div>
                </div>

                <button
                  style={{
                    ...styles.goldSubmitBtn,
                    background: (currentWalletBalance < dailyReturn || hasWithdrawnToday) ? "#334155" : "linear-gradient(135deg, #fef08a 0%, #f59e0b 100%)"
                  }}
                  onClick={() => handleWithdrawSubmit()}
                  disabled={currentWalletBalance < dailyReturn || hasWithdrawnToday}
                >
                  {hasWithdrawnToday ? "Already Requested Today" : "Confirm Withdrawal"}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {selectedTxn && (
        <div style={styles.modalOverlay} onClick={() => setSelectedTxn(null)}>
          <div style={styles.slipCardDark} onClick={(e) => e.stopPropagation()}>
            <div style={styles.slipHeaderCheckGroup}>
              {["rejected", "cancelled", "failed"].includes((selectedTxn.status || "").toLowerCase()) ? (
                <div style={styles.slipCrossCircle}>✕</div>
              ) : (
                <div style={styles.slipCheckCircle}>✓</div>
              )}
              <h4 style={styles.slipHeaderTitle}>
                {selectedTxn.type ? selectedTxn.type.toUpperCase() : "TRANSACTION DETAILS"}
              </h4>
              <strong style={styles.slipAmountText}>
                ₹{Number(selectedTxn.amount || 0).toFixed(2)}
              </strong>
              <div style={styles.slipBadgeRow}>
                <span style={{ ...styles.slipStatusTag, ...getStatusStyleDark(selectedTxn.status) }}>
                  {selectedTxn.status ? selectedTxn.status.toUpperCase() : "VERIFIED"}
                </span>
              </div>
            </div>

            <div style={styles.slipDottedDivider} />

            <div style={styles.slipDetailsTable}>
              <div style={styles.slipRow}>
                <span style={styles.slipLabel}>Receiver / User Name</span>
                <strong style={styles.slipValue}>{user?.name || "SaveMoney User"}</strong>
              </div>

              <div style={styles.slipRow}>
                <span style={styles.slipLabel}>Sender / Account Email</span>
                <strong style={styles.slipValue}>{email || "N/A"}</strong>
              </div>

              <div style={styles.slipRow}>
                <span style={styles.slipLabel}>Transaction ID / UTR</span>
                <strong style={{ ...styles.slipValue, color: "#facc15", wordBreak: "break-all" }}>
                  {selectedTxn.transactionId || selectedTxn._id || selectedTxn.id || "SM-" + Math.random().toString(36).substr(2, 9)}
                </strong>
              </div>

              <div style={styles.slipRow}>
                <span style={styles.slipLabel}>Date & Time</span>
                <strong style={styles.slipValue}>
                  {formatDateTime(selectedTxn.createdAt || selectedTxn.startDate || selectedTxn.date)}
                </strong>
              </div>

              {["rejected", "cancelled", "failed"].includes((selectedTxn.status || "").toLowerCase()) && (
                <div style={{ ...styles.slipRow, background: "rgba(239, 68, 68, 0.2)", padding: "10px", borderRadius: "8px", border: "1px solid #ef4444", flexDirection: "column", alignItems: "flex-start", gap: "4px" }}>
                  <span style={{ ...styles.slipLabel, color: "#f87171", fontWeight: "bold", fontSize: "11px" }}>⚠️ Rejection Reason:</span>
                  <strong style={{ ...styles.slipValue, color: "#ffffff", fontSize: "12px", textAlign: "left" }}>
                    {getTransactionReason(selectedTxn)}
                  </strong>
                </div>
              )}

              <div style={styles.slipRow}>
                <span style={styles.slipLabel}>Remarks / Note</span>
                <strong style={styles.slipValue}>
                  {selectedTxn.type || "wallet transaction"}
                </strong>
              </div>

              <div style={styles.slipRow}>
                <span style={styles.slipLabel}>Security Status</span>
                <strong style={{ ...styles.slipValue, color: "#facc15" }}>SECURE & VERIFIED</strong>
              </div>
            </div>

            <div style={styles.slipFooterBranding}>
              💎 Premium SaveMoney Asset Management
            </div>

            <div style={styles.slipActionGrid}>
              <button 
                style={styles.slipShareBtn}
                onClick={handleShareToWhatsApp}
              >
                💬 Share on WhatsApp ➔
              </button>
              <button 
                style={styles.slipCloseBtn} 
                onClick={() => setSelectedTxn(null)}
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}

      {showAddFundModal && (
        <div style={styles.modalOverlay}>
          <div style={{ ...styles.modalCardDark, maxWidth: "400px", border: "1px solid rgba(245, 158, 11, 0.4)", boxShadow: "0 25px 50px rgba(0,0,0,0.8)" }}>
            <div style={styles.modalHeader}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "20px" }}>💎</span>
                <h3 style={{ margin: 0, fontSize: "16px", color: "#fff", fontWeight: "800" }}>Add Investment Fund</h3>
              </div>
              <button style={styles.closeBtnDark} onClick={() => setShowAddFundModal(false)}>✕</button>
            </div>

            <div style={{ display: "flex", gap: "8px", marginBottom: "14px" }}>
              <button
                type="button"
                style={{
                  flex: 1,
                  padding: "8px",
                  borderRadius: "8px",
                  border: paymentMethodType === "fiat" ? "2px solid #facc15" : "1px solid #334155",
                  background: paymentMethodType === "fiat" ? "rgba(245, 158, 11, 0.2)" : "#0f2138",
                  color: "#fff",
                  fontSize: "11px",
                  fontWeight: "bold",
                  cursor: "pointer"
                }}
                onClick={() => setPaymentMethodType("fiat")}
              >
                🇮🇳 UPI / Gateway (2% Fee)
              </button>
              <button
                type="button"
                style={{
                  flex: 1,
                  padding: "8px",
                  borderRadius: "8px",
                  border: paymentMethodType === "crypto" ? "2px solid #a855f7" : "1px solid #334155",
                  background: paymentMethodType === "crypto" ? "linear-gradient(135deg, rgba(168, 85, 247, 0.3), rgba(236, 72, 153, 0.3))" : "#0f2138",
                  color: "#fff",
                  fontSize: "11px",
                  fontWeight: "bold",
                  cursor: "pointer"
                }}
                onClick={() => setPaymentMethodType("crypto")}
              >
                🪙 Crypto (0% Fee) 🔥
              </button>
            </div>

            {paymentMethodType === "crypto" && (
              <div style={{ background: "linear-gradient(135deg, #7c3aed 0%, #db2777 100%)", borderRadius: "10px", padding: "10px", marginBottom: "14px", textAlign: "center", boxShadow: "0 4px 15px rgba(124, 58, 237, 0.4)" }}>
                <span style={{ fontSize: "12px", color: "#fff", fontWeight: "900", display: "block" }}>
                  🚀 CRYPTO DEPOSIT ACTIVE
                </span>
                <p style={{ fontSize: "11px", color: "#f3e8ff", margin: "3px 0 0 0" }}>
                  No Charges! Zero GST & Zero Platform Fee applied when paying via Crypto.
                </p>
              </div>
            )}

            <div style={{ background: "#040d1a", borderRadius: "10px", padding: "12px", border: "1px dashed rgba(255, 255, 255, 0.15)", marginBottom: "14px" }}>
              <span style={{ fontSize: "11px", fontWeight: "bold", color: "#38bdf8", display: "block", marginBottom: "8px" }}>
                📊 Deposit Calculation Summary
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#cbd5e1" }}>
                  <span>Invest Amount:</span>
                  <strong style={{ color: "#fff" }}>₹{mainAmount.toLocaleString("en-IN")}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#cbd5e1" }}>
                  <span>GST ({paymentMethodType === "fiat" ? "2%" : "0%"}):</span>
                  <strong style={{ color: paymentMethodType === "fiat" ? "#facc15" : "#4ade80" }}>₹{gstAmount.toLocaleString("en-IN")}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#cbd5e1" }}>
                  <span>TDS (0%):</span>
                  <strong style={{ color: "#4ade80" }}>₹{tdsAmount}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#cbd5e1" }}>
                  <span>Platform Fee (0%):</span>
                  <strong style={{ color: "#4ade80" }}>₹{platformFee}</strong>
                </div>
                <div style={{ height: "1px", background: "#1e293b", margin: "2px 0" }}></div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontWeight: "bold" }}>
                  <span style={{ color: "#facc15" }}>Total Add Money:</span>
                  <strong style={{ color: "#facc15", fontSize: "14px" }}>₹{totalAddMoney.toLocaleString("en-IN")}</strong>
                </div>
              </div>
            </div>

            {paymentMethodType === "fiat" ? (
              <div style={{ marginBottom: "10px" }}>
                <button 
                  type="button"
                  style={{
                    ...styles.goldSubmitBtn,
                    background: "linear-gradient(135deg, #fef08a 0%, #f59e0b 100%)",
                    color: "#000",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px"
                  }}
                  onClick={handleRazorpayPayment}
                  disabled={razorpayLoading}
                >
                  <span>⚡</span> {razorpayLoading ? "Processing Payment..." : `Pay ₹${totalAddMoney.toLocaleString("en-IN")} with Razorpay`}
                </button>

                <div style={{ marginTop: "14px", padding: "10px", background: "#040d1a", borderRadius: "8px", border: "1px solid rgba(250, 204, 21, 0.2)", textAlign: "center" }}>
                  <span style={{ fontSize: "11px", color: "#cbd5e1", display: "block", marginBottom: "6px" }}>
                    For UPI Add Money / Having trouble paying in App?
                  </span>
                  <a
                    href="https://save-moneyy-indol.vercel.app/one-time"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-block",
                      color: "#facc15",
                      fontSize: "12px",
                      fontWeight: "bold",
                      textDecoration: "underline",
                      wordBreak: "break-all"
                    }}
                  >
                    Open in Browser to Pay via UPI ➔
                  </a>
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <p style={{ fontSize: "11px", color: "#cbd5e1", margin: 0 }}>
                  Send crypto equivalent to <strong style={{ color: "#a855f7" }}>₹{totalAddMoney.toLocaleString("en-IN")}</strong> to the address below:
                </p>
                <div style={styles.walletBoxDark}>
                  <div style={styles.walletAddrRow}>
                    <span style={styles.walletText}>{COMPANY_WALLET_ADDRESS}</span>
                    <button style={{ ...styles.copyBtn, background: "#a855f7" }} onClick={handleCopyWallet}>Copy</button>
                  </div>
                </div>

                <form onSubmit={handleDepositSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div>
                    <label style={styles.labelDark}>Crypto Txn Hash / ID*</label>
                    <input style={styles.inputModalDark} placeholder="Enter Blockchain Hash" value={txnId} onChange={(e) => setTxnId(e.target.value)} required />
                  </div>
                  <div>
                    <label style={styles.labelDark}>Transfer Screenshot*</label>
                    <input type="file" accept="image/*" style={styles.fileInputDark} onChange={(e) => setScreenshot(e.target.files[0])} required />
                  </div>
                  <button type="submit" style={{ ...styles.goldSubmitBtn, background: "linear-gradient(135deg, #7c3aed 0%, #db2777 100%)", color: "#fff" }} disabled={depositing}>
                    {depositing ? "Submitting..." : "Submit Crypto Deposit Proof"}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {showBankModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalCardDark}>
            <div style={styles.modalHeader}>
              <h3 style={{ margin: 0, fontSize: "18px", color: "#fff" }}>Add Bank Details</h3>
              <button style={styles.closeBtnDark} onClick={() => setShowBankModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSaveBankDetails} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <input style={styles.inputModalDark} placeholder="Holder Name" value={bankForm.holderName} onChange={(e) => setBankForm({ ...bankForm, holderName: e.target.value })} required />
              <input style={styles.inputModalDark} placeholder="Bank Name" value={bankForm.bankName} onChange={(e) => setBankForm({ ...bankForm, bankName: e.target.value })} required />
              <input style={styles.inputModalDark} placeholder="Account Number" value={bankForm.accountNumber} onChange={(e) => setBankForm({ ...bankForm, accountNumber: e.target.value })} required />
              <input style={styles.inputModalDark} placeholder="IFSC Code" value={bankForm.ifsc} onChange={(e) => setBankForm({ ...bankForm, ifsc: e.target.value })} required />
              <button type="submit" style={styles.goldSubmitBtn}>Save Details</button>
            </form>
          </div>
        </div>
      )}

      {showInvestWithdrawModal && activeInvestment && (
        <div style={styles.modalOverlay}>
          <div style={styles.withdrawModalCardDark}>
            <div style={styles.modalHeader}>
              <h3 style={{ margin: 0, fontSize: "16px", color: "#fff" }}>Withdraw Invested Principal</h3>
              <button style={styles.closeBtnDark} onClick={() => setShowInvestWithdrawModal(false)}>✕</button>
            </div>
            <div style={{ ...styles.withdrawBalanceCard, borderColor: "#facc15" }}>
              <span style={{ fontSize: "12px", color: "#94a3b8" }}>Matured Invest Amount</span>
              <strong style={{ fontSize: "22px", color: "#facc15", display: "block" }}>
                ₹ {Number(activeInvestment.amount || 0).toLocaleString("en-IN")}
              </strong>
            </div>

            <div style={{ background: "rgba(245, 158, 11, 0.1)", border: "1px solid #facc15", padding: "10px", borderRadius: "8px", margin: "12px 0", textAlign: "center" }}>
              <span style={{ fontSize: "11px", color: "#facc15", fontWeight: "bold" }}>
                📌 T&C: Minimum 1 Active Referral is required to withdraw principal amount. Current Referrals: {bonusList.length}
              </span>
            </div>

            <button
              style={{
                ...styles.goldSubmitBtn,
                marginTop: "10px"
              }}
              onClick={handleWithdrawInvestAmount}
            >
              Confirm Invest Amount Withdrawal
            </button>
          </div>
        </div>
      )}

      {showReinvestModal && activeInvestment && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalCardDark}>
            <div style={styles.modalHeader}>
              <h3 style={{ margin: 0, fontSize: "16px", color: "#fff" }}>Reinvest Principal Amount</h3>
              <button style={styles.closeBtnDark} onClick={() => setShowReinvestModal(false)}>✕</button>
            </div>
            <div style={{ marginBottom: "12px", background: "#040d1a", padding: "10px", borderRadius: "8px" }}>
              <span style={{ fontSize: "11px", color: "#94a3b8", display: "block" }}>Amount to Reinvest</span>
              <strong style={{ fontSize: "18px", color: "#facc15" }}>₹{Number(activeInvestment.amount || 0).toLocaleString("en-IN")}</strong>
            </div>

            <div style={{ marginTop: "12px", background: "#040d1a", padding: "10px", borderRadius: "8px" }}>
              <span style={{ fontSize: "11px", color: "#94a3b8", display: "block" }}>Return Earnings</span>
              <strong style={{ fontSize: "14px", color: "#38bdf8" }}>
                ₹{activeInvestment.category === "monthly" ? (Number(activeInvestment.amount || 0) === 7500 ? 3000 : 6000) : ((Number(activeInvestment.amount || 0) * currentRate) / 100).toFixed(2)}
              </strong>
            </div>

            <button
              style={{
                ...styles.goldSubmitBtn,
                marginTop: "16px"
              }}
              onClick={handleConfirmReinvest}
            >
              Confirm Reinvest 🚀
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const getStatusStyleDark = (status) => {
  const s = (status || "").toLowerCase();
  if (s === "success" || s === "active" || s === "approved" || s === "accepted") {
    return { background: "rgba(250, 204, 21, 0.2)", color: "#facc15" };
  }
  if (s === "pending") {
    return { background: "rgba(234, 179, 8, 0.2)", color: "#facc15" };
  }
  return { background: "rgba(239, 68, 68, 0.2)", color: "#f87171" };
};

const styles = {
  page: {
    minHeight: "100vh",
    width: "100%",
    background: "#030712",
    padding: "12px",
    fontFamily: "system-ui, -apple-system, sans-serif",
    color: "#f9fafb",
    boxSizing: "border-box",
    display: "flex",
    justifyContent: "center"
  },
  container: {
    width: "100%",
    maxWidth: "480px",
    display: "flex",
    flexDirection: "column",
    gap: "14px"
  },
  loadingPage: {
    minHeight: "100vh",
    background: "#030712",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  spinner: {
    width: "36px",
    height: "36px",
    border: "3px solid rgba(245, 158, 11, 0.2)",
    borderTop: "3px solid #f59e0b",
    borderRadius: "50%",
    animation: "spin 1s linear infinite"
  },
  toast: {
    position: "fixed",
    top: "16px",
    left: "50%",
    transform: "translateX(-50%)",
    color: "white",
    padding: "10px 20px",
    borderRadius: "20px",
    zIndex: 999999,
    fontWeight: "700",
    fontSize: "13px",
    display: "flex",
    alignItems: "center",
    gap: "8px"
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "8px 0"
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },
  menuButton: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "white",
    fontSize: "18px",
    borderRadius: "8px",
    padding: "6px 10px",
    cursor: "pointer"
  },
  brandTitleGroup: {
    display: "flex",
    alignItems: "center",
    gap: "8px"
  },
  logoBox: {
    width: "32px",
    height: "32px",
    background: "linear-gradient(135deg, #f59e0b 0%, #b45309 100%)",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px"
  },
  brandTitle: {
    margin: 0,
    fontSize: "16px",
    fontWeight: "900",
    color: "#fff"
  },
  brandSub: {
    margin: 0,
    fontSize: "9px",
    color: "#9ca3af"
  },
  bonusPillBtn: {
    background: "linear-gradient(135deg, #d97706 0%, #78350f 100%)",
    border: "1px solid #facc15",
    color: "#fff",
    padding: "6px 10px",
    borderRadius: "20px",
    fontSize: "11px",
    fontWeight: "bold",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "4px"
  },
  refreshIconBtn: {
    background: "linear-gradient(135deg, #d97706 0%, #78350f 100%)",
    border: "1px solid #facc15",
    color: "#fff",
    padding: "6px 9px",
    borderRadius: "50%",
    fontSize: "12px",
    fontWeight: "bold",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  notificationDot: {
    background: "#ef4444",
    color: "#fff",
    borderRadius: "50%",
    padding: "1px 5px",
    fontSize: "9px"
  },
  userProfileCircleBtn: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    border: "2px solid #facc15",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "default",
    pointerEvents: "none",
    background: "#1f2937",
    boxShadow: "0 0 8px rgba(250, 204, 21, 0.3)"
  },
  userAvatarImgOnly: {
    width: "100%",
    height: "100%",
    objectFit: "cover"
  },
  userAvatarIconOnly: {
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    color: "#fff"
  },
  updateMarqueeBanner: {
    background: "#111827",
    border: "1.5px solid #f59e0b",
    borderRadius: "10px",
    padding: "6px 10px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    overflow: "hidden",
    boxShadow: "0 0 10px rgba(245, 158, 11, 0.2)"
  },
  updateBadgeBox: {
    background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
    color: "#000",
    padding: "3px 8px",
    borderRadius: "6px",
    fontSize: "10px",
    fontWeight: "900",
    flexShrink: 0,
    letterSpacing: "0.5px"
  },
  marqueeTextContainer: {
    overflow: "hidden",
    whiteSpace: "nowrap",
    flex: 1,
    display: "flex",
    alignItems: "center"
  },
  marqueeTextContent: {
    display: "inline-block",
    animation: "marquee 16s linear infinite",
    fontSize: "11px",
    color: "#fef3c7",
    fontWeight: "600"
  },
  heroBanner: {
    background: "linear-gradient(135deg, #f59e0b 0%, #b45309 100%)",
    border: "2px solid #facc15",
    borderRadius: "16px",
    padding: "14px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 0 20px rgba(245, 158, 11, 0.4)",
    color: "#000"
  },
  heroLeftContent: {
    flex: 1
  },
  heroWelcomeTitle: {
    margin: 0,
    fontSize: "18px",
    fontWeight: "900",
    color: "#000"
  },
  heroSubtitle: {
    fontSize: "12px",
    color: "#1f2937",
    marginTop: "4px",
    lineHeight: "1.3"
  },
  limitedOfferPill: {
    display: "inline-block",
    background: "#000000",
    color: "#facc15",
    padding: "3px 8px",
    borderRadius: "20px",
    fontSize: "10px",
    fontWeight: "bold",
    marginTop: "6px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.3)"
  },
  heroBadgeRow: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    marginTop: "8px"
  },
  shieldIcon: {
    fontSize: "12px"
  },
  heroRightGraphic: {
    textAlign: "right"
  },
  growWealthTag: {
    fontSize: "11px",
    color: "#451a03",
    fontWeight: "900"
  },
  graphicCoinsContainer: {
    fontSize: "28px",
    marginTop: "4px"
  },
  kycAlertPopupCard: {
    background: "linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)",
    border: "2px solid #ef4444",
    borderRadius: "20px",
    padding: "20px 16px",
    width: "100%",
    maxWidth: "380px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    boxShadow: "0 25px 60px rgba(239, 68, 68, 0.4)",
    animation: "popupZoomIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards"
  },
  kycAlertPulseIcon: {
    width: "56px",
    height: "56px",
    borderRadius: "50%",
    background: "rgba(239, 68, 68, 0.2)",
    border: "2px solid #ef4444",
    color: "#ef4444",
    fontSize: "26px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "12px",
    animation: "pulseGlow 2s infinite"
  },
  kycAlertTitle: {
    fontSize: "15px",
    fontWeight: "900",
    color: "#f87171",
    margin: "0 0 12px 0",
    lineHeight: "1.4"
  },
  kycAlertTextContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    background: "rgba(0, 0, 0, 0.35)",
    padding: "12px",
    borderRadius: "12px",
    border: "1px solid rgba(239, 68, 68, 0.2)",
    marginBottom: "16px",
    textAlign: "left"
  },
  kycLangText: {
    fontSize: "11px",
    color: "#e2e8f0",
    margin: 0,
    lineHeight: "1.4"
  },
  kycRedirectBtn: {
    width: "100%",
    padding: "12px",
    background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
    border: "none",
    borderRadius: "12px",
    color: "#ffffff",
    fontWeight: "900",
    fontSize: "12px",
    cursor: "pointer",
    boxShadow: "0 4px 15px rgba(239, 68, 68, 0.5)",
    transition: "transform 0.2s"
  },
  animatedPopupCard: {
    background: "#0f172a",
    border: "2px solid #facc15",
    borderRadius: "20px",
    padding: "12px",
    width: "100%",
    maxWidth: "380px",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    boxShadow: "0 20px 50px rgba(0, 0, 0, 0.9)",
    animation: "popupZoomIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards"
  },
  closeImagePopupBtn: {
    position: "absolute",
    top: "-12px",
    right: "-12px",
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    background: "#ef4444",
    border: "2px solid #ffffff",
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: "14px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.5)",
    zIndex: 10
  },
  bonusRulesImage: {
    width: "100%",
    height: "auto",
    borderRadius: "12px",
    objectFit: "contain",
    maxHeight: "80vh"
  },
  gotItBtn: {
    width: "100%",
    marginTop: "12px",
    padding: "10px",
    background: "linear-gradient(135deg, #fef08a 0%, #f59e0b 100%)",
    border: "none",
    borderRadius: "10px",
    color: "#000",
    fontWeight: "bold",
    fontSize: "13px",
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(245, 158, 11, 0.4)"
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px"
  },
  statCard: {
    background: "linear-gradient(135deg, #d97706 0%, #78350f 100%)",
    border: "1.5px solid #facc15",
    borderRadius: "12px",
    padding: "12px",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0 0 12px rgba(245, 158, 11, 0.25)"
  },
  statHeader: {
    display: "flex",
    alignItems: "center",
    gap: "6px"
  },
  statIconBox: {
    width: "26px",
    height: "26px",
    borderRadius: "6px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "13px",
    color: "#fff"
  },
  statTitle: {
    fontSize: "11px",
    color: "#fef3c7",
    fontWeight: "600"
  },
  statValue: {
    fontSize: "17px",
    fontWeight: "900",
    color: "#ffffff",
    marginTop: "6px"
  },
  statGrowthPositive: {
    fontSize: "10px",
    color: "#a7f3d0",
    fontWeight: "bold",
    marginTop: "2px"
  },
  liveActiveInvestCard: {
    background: "linear-gradient(135deg, #111827 0%, #030712 100%)",
    border: "1px solid #facc15",
    borderRadius: "14px",
    padding: "12px",
    boxShadow: "0 0 15px rgba(250, 204, 21, 0.2)"
  },
  liveInvestHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px"
  },
  livePulseDot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: "#22c55e",
    boxShadow: "0 0 8px #22c55e"
  },
  activePlanTag: {
    background: "rgba(250, 204, 21, 0.2)",
    color: "#facc15",
    fontSize: "9px",
    padding: "2px 8px",
    borderRadius: "10px",
    fontWeight: "bold"
  },
  liveInvestDetailsGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "8px",
    background: "linear-gradient(135deg, #fef08a 0%, #f59e0b 100%)",
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid #facc15"
  },
  liveInvestDetailItem: {
    display: "flex",
    flexDirection: "column"
  },
  liveDetailLabel: {
    fontSize: "10px",
    color: "#78350f",
    fontWeight: "700"
  },
  liveDetailValue: {
    fontSize: "13px",
    fontWeight: "900",
    color: "#000000"
  },
  maturedWalletCard: {
    background: "linear-gradient(135deg, #1f2937 0%, #111827 100%)",
    borderRadius: "14px",
    padding: "12px 14px",
    border: "1px solid #facc15",
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },
  maturedCardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  maturedValueRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "rgba(0,0,0,0.25)",
    padding: "8px 12px",
    borderRadius: "10px"
  },
  withdrawInvestBtn: {
    background: "linear-gradient(90deg, #10b981 0%, #0284c7 100%)",
    border: "none",
    color: "#ffffff",
    fontSize: "10px",
    fontWeight: "bold",
    padding: "7px 10px",
    borderRadius: "6px",
    cursor: "pointer",
    boxShadow: "0 2px 8px rgba(16, 185, 129, 0.3)"
  },
  reinvestBtn: {
    background: "linear-gradient(90deg, #f59e0b 0%, #d97706 100%)",
    border: "none",
    color: "#ffffff",
    fontSize: "10px",
    fontWeight: "bold",
    padding: "7px 10px",
    borderRadius: "6px",
    cursor: "pointer",
    boxShadow: "0 2px 8px rgba(245, 158, 11, 0.3)"
  },
  dailyReturnCard: {
    background: "linear-gradient(135deg, #1f2937 0%, #111827 100%)",
    border: "1px solid #facc15",
    borderRadius: "16px",
    padding: "14px",
    boxShadow: "0 0 20px rgba(245, 158, 11, 0.15)"
  },
  dailyReturnTopRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  goldRupee3DBox: {
    width: "44px",
    height: "44px",
    background: "linear-gradient(135deg, #78350f 0%, #451a03 100%)",
    border: "2px solid #facc15",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 0 10px rgba(250, 204, 21, 0.3)"
  },
  dailyReturnLabel: {
    fontSize: "12px",
    color: "#d1d5db",
    display: "block"
  },
  dailyReturnAmount: {
    fontSize: "24px",
    fontWeight: "900",
    color: "#facc15"
  },
  dailyReturnSubtext: {
    fontSize: "10px",
    color: "#9ca3af",
    marginLeft: "4px"
  },
  growingRightBox: {
    textAlign: "right"
  },
  growingText: {
    fontSize: "10px",
    color: "#9ca3af",
    display: "block"
  },
  growingHighlight: {
    fontSize: "11px",
    color: "#fff"
  },
  actionPillGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
    marginTop: "14px"
  },
  addFundGoldBtn: {
    background: "linear-gradient(135deg, #fef08a 0%, #f59e0b 100%)",
    border: "none",
    borderRadius: "25px",
    padding: "8px 12px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer"
  },
  plusIconBg: {
    width: "24px",
    height: "24px",
    background: "#000",
    color: "#fff",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold"
  },
  withdrawGoldBtn: {
    background: "linear-gradient(135deg, #fef08a 0%, #f59e0b 100%)",
    border: "none",
    borderRadius: "25px",
    padding: "8px 12px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer"
  },
  walletIconBgGold: {
    width: "24px",
    height: "24px",
    background: "#000",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  makeInvestmentCard: {
    background: "#111827",
    border: "1px solid #facc15",
    borderRadius: "16px",
    padding: "14px",
    boxShadow: "0 0 15px rgba(250, 204, 21, 0.1)"
  },
  makeInvestHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "12px"
  },
  smallStepsTag: {
    fontSize: "10px",
    color: "#facc15",
    fontStyle: "italic"
  },
  beginnerPlanMainBtn: {
    background: "linear-gradient(135deg, #10b981 0%, #047857 100%)",
    border: "1px solid #34d399",
    borderRadius: "12px",
    padding: "14px 10px",
    color: "#ffffff",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)"
  },
  proPlanMainBtn: {
    background: "linear-gradient(135deg, #f59e0b 0%, #b45309 100%)",
    border: "1px solid #facc15",
    borderRadius: "12px",
    padding: "14px 10px",
    color: "#ffffff",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    boxShadow: "0 4px 12px rgba(245, 158, 11, 0.3)"
  },
  investmentModalCardDark: {
    background: "#0f172a",
    border: "1.5px solid #facc15",
    borderRadius: "16px",
    padding: "16px",
    width: "100%",
    maxWidth: "380px"
  },
  categoryTabRow: {
    display: "flex",
    gap: "8px"
  },
  categoryTabBtn: {
    flex: 1,
    padding: "8px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.2s ease"
  },
  inputSectionLabel: {
    fontSize: "11px",
    color: "#9ca3af",
    fontWeight: "bold",
    display: "block",
    marginBottom: "6px"
  },
  presetChipGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px"
  },
  presetChip: {
    padding: "6px 10px",
    borderRadius: "8px",
    fontSize: "11px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.2s ease"
  },
  proTenureInput: {
    width: "100px",
    height: "36px",
    borderRadius: "8px",
    border: "1px solid #facc15",
    background: "#0f2138",
    color: "#fff",
    padding: "0 10px",
    fontSize: "13px",
    fontWeight: "bold"
  },
  calculationSummaryCard: {
    background: "#040d1a",
    border: "1px solid rgba(250, 204, 21, 0.3)",
    borderRadius: "12px",
    padding: "12px",
    marginTop: "12px"
  },
  summaryTitle: {
    margin: "0 0 8px 0",
    fontSize: "12px",
    color: "#fff",
    fontWeight: "800"
  },
  summaryGrid: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    marginBottom: "12px"
  },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  summaryLabel: {
    fontSize: "10px",
    color: "#cbd5e1"
  },
  summaryValue: {
    fontSize: "11px",
    color: "#fff",
    fontWeight: "700"
  },
  startInvestmentSubmitBtn: {
    width: "100%",
    padding: "10px",
    background: "linear-gradient(135deg, #fef08a 0%, #f59e0b 100%)",
    border: "none",
    borderRadius: "8px",
    color: "#000",
    fontSize: "13px",
    fontWeight: "900",
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(245, 158, 11, 0.3)"
  },
  historyCard: {
    background: "#111827",
    border: "1px solid #facc15",
    borderRadius: "16px",
    padding: "12px",
    boxShadow: "0 0 15px rgba(250, 204, 21, 0.1)"
  },
    historyCardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px"
  }
};
