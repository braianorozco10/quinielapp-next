"use client";

import { useState, useEffect } from "react";
import AuthScreen from "@/components/AuthScreen";
import DashboardScreen from "@/components/DashboardScreen";
import GoogleModal from "@/components/GoogleModal";
import EditProfileModal from "@/components/EditProfileModal";
import ToastManager from "@/components/ToastManager";
import { DEFAULT_QUINIELAS, mergeQuinielas, createQuinielaForGroup } from "@/data/defaultQuinielas";

const DEFAULT_USER = {
  name: "Carlos Benítez",
  email: "carlos.benitez@gmail.com",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80",
  points: {
    office: 120,
    neighborhood: 85,
    champions: 125
  },
  level: "Nivel 4: Experto",
  rank: "#42",
  friends: [
    { name: "Sofía Herrera", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80", status: "online", points: 145 },
    { name: "Carlos Ruiz", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80", status: "offline", points: 118 },
    { name: "Mariana Gómez", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80", status: "online", points: 95 }
  ],
  groupMembers: [
    { name: "Carlos Benítez (Administrador)", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80", role: "Admin", points: 330 },
    { name: "Sofía Herrera", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80", role: "Miembro", points: 145 },
    { name: "Carlos Ruiz", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80", role: "Miembro", points: 118 },
    { name: "Mariana Gómez", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80", role: "Miembro", points: 95 }
  ],
  quinielas: DEFAULT_QUINIELAS
};

function withQuinielas(userData) {
  return {
    ...userData,
    quinielas: mergeQuinielas(userData.quinielas)
  };
}

export default function Home() {
  const [user, setUser] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState("inicio");
  const [isGoogleModalOpen, setIsGoogleModalOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    setMounted(true);
    const cachedUser = localStorage.getItem("quinielapp_user");
    if (cachedUser) {
      setUser(withQuinielas(JSON.parse(cachedUser)));
    }
  }, []);

  const showToast = (message, type = "info") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleEmailLogin = (email, password) => {
    const name = email.split("@")[0];
    const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);
    
    // Customize admin name in DEFAULT_USER copy based on logins name
    const initialGroupMembers = DEFAULT_USER.groupMembers.map(member => {
      if (member.role === "Admin") {
        return { ...member, name: `${capitalizedName} (Administrador)` };
      }
      return member;
    });

    const newUser = withQuinielas({
      ...DEFAULT_USER,
      name: capitalizedName,
      email: email,
      groupMembers: initialGroupMembers
    });

    setUser(newUser);
    localStorage.setItem("quinielapp_user", JSON.stringify(newUser));
    showToast("¡Ingreso exitoso! Bienvenido de nuevo.", "success");
  };

  const handleEmailRegister = (name, email, password) => {
    const newUser = withQuinielas({
      ...DEFAULT_USER,
      name: name,
      email: email,
      points: { office: 0, neighborhood: 0, champions: 0 },
      friends: [],
      groupMembers: [
        { name: name + " (Administrador)", avatar: DEFAULT_USER.avatar, role: "Admin", points: 0 }
      ],
      quinielas: DEFAULT_QUINIELAS.map((q) => ({ ...q, submitted: false, picks: {} }))
    });
    setUser(newUser);
    localStorage.setItem("quinielapp_user", JSON.stringify(newUser));
    showToast("¡Registro completo! Tu cuenta fue creada.", "success");
  };

  const handleGoogleLoginClick = () => {
    setIsGoogleModalOpen(true);
  };

  const handleGoogleModalClose = () => {
    setIsGoogleModalOpen(false);
  };

  const handleGoogleLogin = (name, email) => {
    const avatar = name.includes("Carlos")
      ? "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80"
      : "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80";

    const initialGroupMembers = DEFAULT_USER.groupMembers.map(member => {
      if (member.role === "Admin") {
        return { ...member, name: `${name} (Administrador)`, avatar };
      }
      return member;
    });

    const newUser = withQuinielas({
      ...DEFAULT_USER,
      name: name,
      email: email,
      avatar: avatar,
      groupMembers: initialGroupMembers
    });

    setUser(newUser);
    localStorage.setItem("quinielapp_user", JSON.stringify(newUser));
    setIsGoogleModalOpen(false);
    showToast(`Sesión iniciada con Google como ${name}`, "success");
  };

  const handleLogout = () => {
    localStorage.removeItem("quinielapp_user");
    setUser(null);
    setActiveTab("inicio");
    showToast("Has cerrado sesión correctamente.", "info");
  };

  const handleSaveProfile = (newName, newAvatar) => {
    const updatedUser = {
      ...user,
      name: newName,
      avatar: newAvatar,
      groupMembers: user.groupMembers.map((member) => {
        if (member.role === "Admin") {
          return { ...member, name: `${newName} (Administrador)`, avatar: newAvatar };
        }
        return member;
      })
    };
    setUser(updatedUser);
    localStorage.setItem("quinielapp_user", JSON.stringify(updatedUser));
    setIsEditProfileOpen(false);
    showToast("Perfil actualizado correctamente.", "success");
  };

  const handleCopyInviteLink = () => {
    try {
      navigator.clipboard.writeText("https://quinielapp.com/join?ref=Q748F29");
      showToast("Enlace de invitación copiado al portapapeles", "success");
    } catch (err) {
      showToast("Error al copiar enlace automáticamente.", "error");
    }
  };

  const handleSendInviteEmail = (email) => {
    showToast(`Invitación enviada exitosamente a ${email}`, "success");
  };

  const handleChallengeFriend = (name) => {
    showToast(`¡Has desafiado a ${name} en el próximo Clásico! Aceptación pendiente.`, "success");
  };

  const handleAddFriend = (name) => {
    const newFriend = {
      name: name,
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80",
      status: "online",
      points: Math.floor(Math.random() * 80) + 70
    };

    const updatedUser = {
      ...user,
      friends: [...user.friends, newFriend],
      groupMembers: [
        ...user.groupMembers,
        {
          name: name,
          avatar: newFriend.avatar,
          role: "Miembro",
          points: newFriend.points
        }
      ]
    };

    setUser(updatedUser);
    localStorage.setItem("quinielapp_user", JSON.stringify(updatedUser));
    showToast(`¡Solicitud aceptada! ${name} ahora es tu amigo.`, "success");
    setActiveTab("inicio");
  };

  const handleCreateGroup = (name, tournament, scoring) => {
    const randomGroupKey = `group_${Date.now()}`;
    const updatedUser = {
      ...user,
      points: {
        ...user.points,
        [randomGroupKey]: 0
      },
      quinielas: [
        ...(user.quinielas || []),
        createQuinielaForGroup(randomGroupKey, name)
      ]
    };
    setUser(updatedUser);
    localStorage.setItem("quinielapp_user", JSON.stringify(updatedUser));
    const code = "Q" + Math.floor(100000 + Math.random() * 900000);
    showToast(`¡Grupo "${name}" creado para el torneo ${tournament}! Código: ${code}`, "success");
    setActiveTab("inicio");
  };

  const handleKickMember = (name) => {
    if (confirm(`¿Estás seguro de que deseas expulsar a ${name} del grupo?`)) {
      const updatedUser = {
        ...user,
        groupMembers: user.groupMembers.filter((m) => m.name !== name),
        friends: user.friends.filter((f) => f.name !== name)
      };
      setUser(updatedUser);
      localStorage.setItem("quinielapp_user", JSON.stringify(updatedUser));
      showToast(`Se expulsó a ${name} de la liga.`, "info");
    }
  };

  const handleCalculatePoints = (scores) => {
    const officePoints = (user.points.office || 0) + 30;
    const neighborhoodPoints = (user.points.neighborhood || 0) + 15;
    const championsPoints = (user.points.champions || 0) + 20;

    const newPointsObj = {
      ...user.points,
      office: officePoints,
      neighborhood: neighborhoodPoints,
      champions: championsPoints
    };

    // Keep active group points as well
    Object.keys(user.points).forEach(key => {
      if (key !== "office" && key !== "neighborhood" && key !== "champions") {
        newPointsObj[key] = (user.points[key] || 0) + 10; // add some simulator points to other groups too
      }
    });

    const total = Object.values(newPointsObj).reduce((sum, val) => sum + val, 0);
    
    // Find name prefix of admin
    const adminName = user.groupMembers.find(m => m.role === "Admin")?.name || `${user.name} (Administrador)`;

    const updatedUser = {
      ...user,
      points: newPointsObj,
      groupMembers: user.groupMembers.map((m) => {
        if (m.role === "Admin") {
          return { ...m, name: adminName, points: total };
        }
        return m;
      })
    };

    setUser(updatedUser);
    localStorage.setItem("quinielapp_user", JSON.stringify(updatedUser));
    showToast(`¡Marcadores oficiales actualizados! Sumaste +65 puntos en tus quinielas activas.`, "success");
    setActiveTab("inicio");
  };

  const handleSendSupportMessage = (subject, message) => {
    showToast("Mensaje enviado al soporte técnico. Te contactaremos pronto.", "success");
  };

  const handleSubmitQuiniela = (quinielaId, picks) => {
    const quiniela = user.quinielas?.find((q) => q.id === quinielaId);
    if (!quiniela) return;

    const allFilled = quiniela.matches.every((match) => {
      const pick = picks[match.id];
      return pick && pick.home !== "" && pick.away !== "";
    });

    if (!allFilled) {
      showToast("Completa el marcador de todos los partidos antes de enviar.", "error");
      return;
    }

    const updatedUser = {
      ...user,
      quinielas: user.quinielas.map((q) =>
        q.id === quinielaId ? { ...q, submitted: true, picks } : q
      )
    };

    setUser(updatedUser);
    localStorage.setItem("quinielapp_user", JSON.stringify(updatedUser));
    showToast(`Quiniela de "${quiniela.groupName}" enviada correctamente.`, "success");
  };

  if (!mounted) {
    return (
      <>
        <div className="glow-blob blob-1"></div>
        <div className="glow-blob blob-2"></div>
        <div className="app-container"></div>
      </>
    );
  }

  return (
    <>
      <div className="glow-blob blob-1"></div>
      <div className="glow-blob blob-2"></div>
      
      <ToastManager toasts={toasts} removeToast={removeToast} />

      <GoogleModal
        isOpen={isGoogleModalOpen}
        onClose={handleGoogleModalClose}
        onLogin={handleGoogleLogin}
      />

      <EditProfileModal
        isOpen={isEditProfileOpen}
        user={user}
        onClose={() => setIsEditProfileOpen(false)}
        onSave={handleSaveProfile}
      />

      {user ? (
        <DashboardScreen
          user={user}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onLogout={handleLogout}
          onOpenEditProfile={() => setIsEditProfileOpen(true)}
          onCopyInviteLink={handleCopyInviteLink}
          onSendInviteEmail={handleSendInviteEmail}
          onAddFriend={handleAddFriend}
          onChallengeFriend={handleChallengeFriend}
          onCreateGroup={handleCreateGroup}
          onKickMember={handleKickMember}
          onCalculatePoints={handleCalculatePoints}
          onSendSupportMessage={handleSendSupportMessage}
          onSubmitQuiniela={handleSubmitQuiniela}
        />
      ) : (
        <AuthScreen
          onLogin={handleEmailLogin}
          onRegister={handleEmailRegister}
          onGoogleAuth={handleGoogleLoginClick}
        />
      )}
    </>
  );
}
