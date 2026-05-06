// React Landing Page Template — Hero + sections
// Combine with your framework (Next.js, Remix, Vite)

import React from 'react';

export default function LandingPage({ hero, features, pricing, testimonials, cta }) {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: '#111827", background: '#fff' }}>

      {/* Navbar */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 30, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #E5E7EB' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
          <a href="/" style={{ fontWeight: 700, fontSize: '1.25rem', color: '#6366F1', textDecoration: 'none' }}>{hero?.brand || 'Brand'}</a>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              {['Features', 'Pricing', 'Reviews'].map(item => (
                <a key={item} href={`#${item.toLowerCase()}`} style={{ fontSize: '0.875rem', fontWeight: 500, color: '#6B7280', textDecoration: 'none' }}>{item}</a>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <a href="/login" style={{ fontSize: '0.875rem', fontWeight: 500, color: '#6B7280', textDecoration: 'none', padding: '0.5rem 1rem' }}>Sign in</a>
              <a href="/signup" style={{ fontSize: '0.875rem', fontWeight: 600, color: '#fff', background: '#6366F1', borderRadius: '0.5rem', padding: '0.5rem 1rem', textDecoration: 'none' }}>Get started free</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      {hero && (
        <section style={{ padding: '6rem 0', background: 'linear-gradient(135deg, #EEF2FF 0%, #fff 100%)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <span style={{ display: 'inline-block', padding: '0.25rem 0.75rem', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#6366F1', background: '#EEF2FF', borderRadius: '9999px', marginBottom: '1rem' }}>{hero.eyebrow}</span>
              <h1 style={{ fontSize: '3.5rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem', color: '#111827' }}>{hero.headline}</h1>
              <p style={{ fontSize: '1.125rem', color: '#6B7280', lineHeight: 1.7, marginBottom: '2rem' }}>{hero.subheadline}</p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                <a href="/signup" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', background: '#6366F1', color: '#fff', borderRadius: '0.75rem', fontWeight: 600, textDecoration: 'none', boxShadow: '0 4px 14px rgba(99,102,241,0.35)' }}>{hero.ctaPrimary}</a>
                <a href="#demo" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', background: '#fff', color: '#6366F1', border: '1px solid #E5E7EB', borderRadius: '0.75rem', fontWeight: 500, textDecoration: 'none' }}>{hero.ctaSecondary} →</a>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#9CA3AF' }}>{hero.socialProof}</p>
            </div>
            {hero.visual && <div style={{ borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.12)' }}>{hero.visual}</div>}
          </div>
        </section>
      )}

      {/* Features */}
      {features && (
        <section id="features" style={{ padding: '5rem 0' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>{features.headline}</h2>
              <p style={{ fontSize: '1.125rem', color: '#6B7280' }}>{features.subheadline}</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {(features.cards || []).map((card, i) => (
                <div key={i} style={{ padding: '1.5rem', background: '#F9FAFB', borderRadius: '0.75rem', border: '1px solid #E5E7EB' }}>
                  <div style={{ width: 48, height: 48, background: '#EEF2FF', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '1.25rem' }}>{card.icon}</span>
                  </div>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>{card.title}</h3>
                  <p style={{ color: '#6B7280', fontSize: '0.9375rem', lineHeight: 1.6 }}>{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Pricing */}
      {pricing && (
        <section id="pricing" style={{ padding: '5rem 0', background: '#F9FAFB' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>{pricing.headline}</h2>
              <p style={{ fontSize: '1.125rem', color: '#6B7280' }}>{pricing.subheadline}</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', maxWidth: 900, margin: '0 auto' }}>
              {(pricing.tiers || []).map((tier, i) => (
                <div key={i} style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: '1rem', padding: '2rem', display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>{tier.name}</h3>
                  <p style={{ color: '#6B7280', fontSize: '0.875rem', marginBottom: '1.5rem' }}>{tier.description}</p>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <span style={{ fontSize: '2.5rem', fontWeight: 800 }}>{tier.price}</span>
                    <span style={{ color: '#6B7280' }}>/month</span>
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, flex: 1, marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {(tier.features || []).map((f, j) => (
                      <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9375rem' }}>
                        <svg width="16" height="16" fill="none" stroke="#10B981" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a href="/signup" style={{ display: 'block', textAlign: 'center', padding: '0.75rem', background: i === 1 ? '#6366F1' : '#F9FAFB', color: i === 1 ? '#fff' : '#111827', borderRadius: '0.75rem', fontWeight: 600, textDecoration: 'none', border: i !== 1 ? '1px solid #E5E7EB' : 'none' }}>{tier.cta}</a>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      {cta && (
        <section style={{ padding: '5rem 0', background: 'linear-gradient(135deg, #6366F1, #4338CA)' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#fff', marginBottom: '1rem' }}>{cta.headline}</h2>
            <p style={{ fontSize: '1.125rem', color: 'rgba(255,255,255,0.75)', marginBottom: '2rem' }}>{cta.subtext}</p>
            <a href="/signup" style={{ display: 'inline-block', padding: '0.875rem 2rem', background: '#fff', color: '#6366F1', borderRadius: '0.75rem', fontWeight: 700, textDecoration: 'none', fontSize: '1rem' }}>{cta.button}</a>
          </div>
        </section>
      )}

    </div>
  );
}