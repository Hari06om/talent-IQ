'use client';
import React, { useState } from 'react';
import {
    Trophy,Zap,Gift,BookOpen,Share2, Edit3, Sparkles, ChevronRight, CheckCircle2, Code2, Star,
} from 'lucide-react';

// --- Mock auth hook for standalone use ---
const useAuth = () => ({
    user: {
        name: 'Hari Om Verma',
        email: 'hariohmverma96@gmail.com',
        _id: 'usr_4f2a9b1c3d8e',
    },
});

// ─── Main Component ───────────────────────────────────────────────────────────
function ProfileCard() {
    const { user } = useAuth();
    const [copied, setCopied] = useState(false);

    const getUserInitials = () => {
        if (!user?.name) return 'U';
        const names = user.name.split(' ');
        if (names.length >= 2) return names[0][0] + names[1][0];
        return user.name.substring(0, 2).toUpperCase();
    };

    const getUsername = () => {
        if (!user?.email) return 'user';
        return user.email.split('@')[0];
    };

    const handleShare = () => {
        navigator.clipboard?.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="profile-root">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

                .profile-root {
                    font-family: 'Syne', sans-serif;
                    min-height: 100vh;
                    background: #0a0a0a;
                    display: flex;
                    justify-content: center;
                    align-items: flex-start;
                    padding: 2rem 1rem;
                }

                .profile-card {
                    width: 100%;
                    max-width: 420px;
                    background: #111111;
                    border: 1px solid #1f1f1f;
                    border-radius: 24px;
                    overflow: hidden;
                    position: relative;
                }

                /* ── Header Banner ── */
                .card-banner {
                    height: 110px;
                    background: linear-gradient(135deg, #1a0a00 0%, #2d1200 40%, #0a0a0a 100%);
                    position: relative;
                    overflow: hidden;
                }
                .card-banner::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background: radial-gradient(ellipse at 30% 50%, rgba(251,146,60,0.18) 0%, transparent 70%);
                }
                .banner-grid {
                    position: absolute;
                    inset: 0;
                    background-image:
                        linear-gradient(rgba(251,146,60,0.04) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(251,146,60,0.04) 1px, transparent 1px);
                    background-size: 32px 32px;
                }
                .banner-tag {
                    position: absolute;
                    top: 16px;
                    right: 16px;
                    background: rgba(251,146,60,0.1);
                    border: 1px solid rgba(251,146,60,0.2);
                    color: #fb923c;
                    font-size: 10px;
                    font-weight: 600;
                    letter-spacing: 2px;
                    padding: 4px 10px;
                    border-radius: 999px;
                    text-transform: uppercase;
                }

                /* ── Avatar ── */
                .avatar-wrap {
                    position: absolute;
                    bottom: -44px;
                    left: 24px;
                    z-index: 2;
                }
                .avatar-ring {
                    padding: 3px;
                    background: linear-gradient(135deg, #fb923c, #facc15);
                    border-radius: 20px;
                    display: inline-block;
                }
                .avatar-inner {
                    width: 80px;
                    height: 80px;
                    background: #1a1a1a;
                    border-radius: 17px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 28px;
                    font-weight: 800;
                    color: #fb923c;
                    letter-spacing: -1px;
                    position: relative;
                }
                .online-dot {
                    position: absolute;
                    bottom: -3px;
                    right: -3px;
                    width: 14px;
                    height: 14px;
                    background: #22c55e;
                    border-radius: 50%;
                    border: 2px solid #1a1a1a;
                }
                .online-dot::after {
                    content: '';
                    position: absolute;
                    inset: -3px;
                    border-radius: 50%;
                    background: #22c55e;
                    opacity: 0.3;
                    animation: pulse 2s infinite;
                }
                @keyframes pulse {
                    0%, 100% { transform: scale(1); opacity: 0.3; }
                    50% { transform: scale(1.6); opacity: 0; }
                }

                /* ── Profile Info ── */
                .card-body {
                    padding: 56px 24px 24px;
                }
                .profile-top {
                    display: flex;
                    justify-content: flex-end;
                    align-items: flex-start;
                    margin-bottom: 12px;
                }
                .action-btns {
                    display: flex;
                    gap: 8px;
                }
                .btn-primary {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    background: linear-gradient(135deg, #fb923c, #f97316);
                    color: #000;
                    border: none;
                    border-radius: 10px;
                    padding: 8px 16px;
                    font-size: 13px;
                    font-weight: 700;
                    font-family: 'Syne', sans-serif;
                    cursor: pointer;
                    transition: opacity 0.2s, transform 0.2s;
                    letter-spacing: 0.3px;
                }
                .btn-primary:hover { opacity: 0.9; transform: translateY(-1px); }

                .btn-icon {
                    background: #1a1a1a;
                    border: 1px solid #2a2a2a;
                    color: #888;
                    border-radius: 10px;
                    padding: 8px 10px;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: border-color 0.2s, color 0.2s;
                }
                .btn-icon:hover { border-color: #fb923c; color: #fb923c; }
                .btn-icon.copied { border-color: #22c55e; color: #22c55e; }

                .profile-name {
                    font-size: 22px;
                    font-weight: 800;
                    color: #fff;
                    margin: 0 0 2px;
                    letter-spacing: -0.5px;
                }
                .profile-username {
                    font-size: 13px;
                    color: #555;
                    margin: 0 0 4px;
                }
                .profile-id {
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 10px;
                    color: #333;
                    letter-spacing: 1px;
                }

                /* ── Divider ── */
                .divider {
                    height: 1px;
                    background: linear-gradient(90deg, transparent, #1f1f1f, transparent);
                    margin: 20px 0;
                }

                /* ── Section ── */
                .section { margin-bottom: 20px; }
                .section-header {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    margin-bottom: 12px;
                }
                .section-title {
                    font-size: 13px;
                    font-weight: 700;
                    color: #888;
                    text-transform: uppercase;
                    letter-spacing: 2px;
                    margin: 0;
                }

                /* ── Stat Cards ── */
                .stat-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 10px;
                }
                .stat-card {
                    background: #161616;
                    border: 1px solid #1f1f1f;
                    border-radius: 14px;
                    padding: 16px;
                    cursor: pointer;
                    transition: border-color 0.2s, transform 0.2s;
                }
                .stat-card:hover { transform: translateY(-2px); }
                .stat-card.purple:hover { border-color: rgba(168,85,247,0.4); }
                .stat-card.orange:hover { border-color: rgba(251,146,60,0.4); }
                .stat-label {
                    font-size: 11px;
                    color: #444;
                    margin: 0 0 10px;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }
                .stat-value-row {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .stat-icon-wrap {
                    width: 28px;
                    height: 28px;
                    border-radius: 8px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .stat-icon-wrap.purple { background: rgba(168,85,247,0.12); color: #a855f7; }
                .stat-icon-wrap.orange { background: rgba(251,146,60,0.12); color: #fb923c; }
                .stat-number {
                    font-size: 24px;
                    font-weight: 800;
                    color: #fff;
                    letter-spacing: -1px;
                }

                /* ── Empty Achievement ── */
                .empty-box {
                    background: #161616;
                    border: 1px dashed #232323;
                    border-radius: 14px;
                    padding: 28px;
                    text-align: center;
                    transition: border-color 0.2s;
                }
                .empty-box:hover { border-color: #333; }
                .empty-icon { color: #2a2a2a; margin: 0 auto 10px; display: block; }
                .empty-title { font-size: 13px; font-weight: 600; color: #444; margin: 0 0 4px; }
                .empty-sub { font-size: 11px; color: #333; margin: 0; }

                /* ── Language Row ── */
                .lang-row {
                    background: #161616;
                    border: 1px solid #1f1f1f;
                    border-radius: 14px;
                    padding: 14px 16px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    cursor: pointer;
                    transition: border-color 0.2s, background 0.2s;
                }
                .lang-row:hover { border-color: rgba(251,146,60,0.3); background: #1a1a1a; }
                .lang-left { display: flex; gap: 12px; align-items: center; }
                .lang-badge {
                    width: 40px; height: 40px;
                    background: linear-gradient(135deg, #facc15, #fb923c);
                    border-radius: 10px;
                    display: flex; align-items: center; justify-content: center;
                    font-size: 11px; font-weight: 800; color: #000; letter-spacing: 0.5px;
                }
                .lang-name { font-size: 14px; font-weight: 600; color: #e5e5e5; margin: 0 0 2px; }
                .lang-count { font-size: 11px; color: #444; margin: 0; }
                .lang-arrow { color: #333; }

                /* ── Level Bar ── */
                .level-wrap {
                    background: #161616;
                    border: 1px solid #1f1f1f;
                    border-radius: 14px;
                    padding: 16px;
                }
                .level-top {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 10px;
                }
                .level-label { font-size: 13px; font-weight: 600; color: #666; }
                .level-badge {
                    font-size: 11px;
                    font-weight: 700;
                    color: #fb923c;
                    background: rgba(251,146,60,0.1);
                    border: 1px solid rgba(251,146,60,0.2);
                    padding: 2px 10px;
                    border-radius: 999px;
                    letter-spacing: 1px;
                    text-transform: uppercase;
                }
                .level-bar-bg {
                    height: 4px;
                    background: #1f1f1f;
                    border-radius: 999px;
                    overflow: hidden;
                }
                .level-bar-fill {
                    height: 100%;
                    width: 5%;
                    background: linear-gradient(90deg, #fb923c, #facc15);
                    border-radius: 999px;
                    transition: width 1s ease;
                }
                .level-xp { font-size: 10px; color: #333; margin-top: 6px; font-family: 'JetBrains Mono', monospace; }
            `}</style>

            <div className="profile-card">

                {/* Banner */}
                <div className="card-banner">
                    <div className="banner-grid" />
                    <div className="banner-tag">● Active</div>
                    <div className="avatar-wrap">
                        <div className="avatar-ring">
                            <div className="avatar-inner">
                                {getUserInitials()}
                                <div className="online-dot" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Body */}
                <div className="card-body">

                    {/* Action buttons top-right */}
                    <div className="profile-top">
                        <div className="action-btns">
                            <button className="btn-primary">
                                <Edit3 size={13} />
                                Edit Profile
                            </button>
                            <button
                                className={`btn-icon ${copied ? 'copied' : ''}`}
                                onClick={handleShare}
                                title="Copy link"
                            >
                                {copied ? <CheckCircle2 size={15} /> : <Share2 size={15} />}
                            </button>
                        </div>
                    </div>

                    {/* Name */}
                    <p className="profile-name">{user?.name || 'User'}</p>
                    <p className="profile-username">@{getUsername()}</p>
                    <p className="profile-id">ID · {user?._id?.slice(-12) || '000-000-000'}</p>

                    <div className="divider" />

                    {/* Level */}
                    <div className="section">
                        <div className="level-wrap">
                            <div className="level-top">
                                <span className="level-label">Level Progress</span>
                                <span className="level-badge">Newbie</span>
                            </div>
                            <div className="level-bar-bg">
                                <div className="level-bar-fill" />
                            </div>
                            <p className="level-xp">0 / 500 XP to next level</p>
                        </div>
                    </div>

                    {/* Byte Vault */}
                    <div className="section">
                        <div className="section-header">
                            <Zap size={14} color="#a855f7" />
                            <p className="section-title">Byte Vault</p>
                        </div>
                        <div className="stat-grid">
                            <div className="stat-card purple">
                                <p className="stat-label">Core Bytes</p>
                                <div className="stat-value-row">
                                    <div className="stat-icon-wrap purple">
                                        <Zap size={14} />
                                    </div>
                                    <span className="stat-number">0</span>
                                </div>
                            </div>
                            <div className="stat-card orange">
                                <p className="stat-label">Epic Bytes</p>
                                <div className="stat-value-row">
                                    <div className="stat-icon-wrap orange">
                                        <Gift size={14} />
                                    </div>
                                    <span className="stat-number">0</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Achievements */}
                    <div className="section">
                        <div className="section-header">
                            <Trophy size={14} color="#facc15" />
                            <p className="section-title">Achievements</p>
                        </div>
                        <div className="empty-box">
                            <Sparkles size={32} className="empty-icon" />
                            <p className="empty-title">No badges yet</p>
                            <p className="empty-sub">Solve challenges to unlock achievements</p>
                        </div>
                    </div>

                    {/* Languages */}
                    <div className="section">
                        <div className="section-header">
                            <Code2 size={14} color="#60a5fa" />
                            <p className="section-title">Languages</p>
                        </div>
                        <div className="lang-row">
                            <div className="lang-left">
                                <div className="lang-badge">JS</div>
                                <div>
                                    <p className="lang-name">JavaScript</p>
                                    <p className="lang-count">0 problems solved</p>
                                </div>
                            </div>
                            <ChevronRight size={16} className="lang-arrow" />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default ProfileCard;