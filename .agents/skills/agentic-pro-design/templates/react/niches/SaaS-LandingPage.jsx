import React, { useState } from 'react';

export default function SaaSLandingPage({ hero, features, stats, pricing, testimonials, cta, footer }) {
  const [billing, setBilling] = useState('monthly');
  const primary = '#6366F1', primaryHover = '#4F46E5', accent = '#10B981';

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: '#111827', background: '#fff' }}>
      {/* Sticky Navbar */}
      <div style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #E5E7EB' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
          <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '1.25rem', color: primary, textDecoration: 'none' }}>
            <div style={{ width: 32, height: 32, background: primary, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="18" height="18" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
            </div>
            {hero?.brand || 'Brand'}
          </a>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            {['Features', 'Pricing', 'Reviews', 'FAQ'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} style={{ fontSize: '0.875rem', fontWeight: 500, color: '#6B7280', textDecoration: 'none' }}>{item}</a>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <a href="/login" style={{ fontSize: '0.875rem', fontWeight: 500, color: '#6B7280', textDecoration: 'none' }}>Sign in</a>
            <a href="/signup" style={{ fontSize: '0.875rem', fontWeight: 600, color: '#fff', background: primary, borderRadius: 8, padding: '0.5rem 1rem', textDecoration: 'none' }}>Get started</a>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section style={{ padding: '7rem 0 5rem', background: 'linear-gradient(135deg, #EEF2FF 0%, #fff 100%)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <div>
            {hero?.badge && (
              <span style={{ display: 'inline-block', padding: '0.25rem 0.75rem', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: primary, background: '#EEF2FF', borderRadius: 9999, marginBottom: '1rem' }}>{hero.badge}</span>
            )}
            <h1 style={{ fontSize: '3.5rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem', color: '#111827' }}>{hero?.headline || 'Your headline here'}</h1>
            <p style={{ fontSize: '1.125rem', color: '#6B7280', lineHeight: 1.7, marginBottom: '2rem', maxWidth: '32rem' }}>{hero?.subheadline || 'Your subheadline here.'}</p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              <a href="/signup" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.875rem 1.75rem', background: primary, color: '#fff', borderRadius: 12, fontWeight: 700, textDecoration: 'none', boxShadow: `0 4px 14px ${primary}40` }}>{hero?.ctaPrimary || 'Get started free'} →</a>
              <a href="#demo" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.875rem 1.75rem', background: '#fff', color: primary, border: '1px solid #E5E7EB', borderRadius: 12, fontWeight: 500, textDecoration: 'none' }}>{hero?.ctaSecondary || 'See how it works'}</a>
            </div>
            <p style={{ fontSize: '0.875rem', color: '#9CA3AF' }}>{hero?.socialProof || 'Trusted by 2,000+ teams worldwide.'}</p>
          </div>
          {hero?.visual && <div>{hero.visual}</div>}
        </div>
      </section>

      {/* Features */}
      <section id="features" style={{ padding: '5rem 0', background: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>{features?.headline || 'Everything you need'}</h2>
            <p style={{ fontSize: '1.125rem', color: '#6B7280', maxWidth: '32rem', margin: '0 auto' }}>{features?.subheadline || 'All the tools you need to grow.'}</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {(features?.cards || []).map((card, i) => (
              <div key={i} style={{ padding: '1.5rem', background: '#F9FAFB', borderRadius: '0.75rem', border: '1px solid #E5E7EB', transition: 'all 0.2s' }}>
                <div style={{ width: 48, height: 48, background: '#EEF2FF', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>{card.icon}</div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>{card.title}</h3>
                <p style={{ color: '#6B7280', fontSize: '0.9375rem', lineHeight: 1.6, margin: 0 }}>{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '3rem 0', background: primary }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem', textAlign: 'center' }}>
          {(stats || []).map((stat, i) => (
            <div key={i}>
              <div style={{ fontSize: '3rem', fontWeight: 800, color: '#fff', lineHeight: 1 }}>{stat.value}</div>
              <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'rgba(255,255,255,0.75)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.5rem' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" style={{ padding: '5rem 0', background: '#F9FAFB' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>{pricing?.headline || 'Simple pricing'}</h2>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', background: '#fff', borderRadius: 12, padding: '0.375rem', border: '1px solid #E5E7EB', marginTop: '1rem' }}>
              <button onClick={() => setBilling('monthly')} style={{ padding: '0.5rem 1.25rem', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.875rem', background: billing === 'monthly' ? primary : 'transparent', color: billing === 'monthly' ? '#fff' : '#6B7280', transition: 'all 0.15s' }}>Monthly</button>
              <button onClick={() => setBilling('annual')} style={{ padding: '0.5rem 1.25rem', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.875rem', background: billing === 'annual' ? primary : 'transparent', color: billing === 'annual' ? '#fff' : '#6B7280', transition: 'all 0.15s' }}>Annual <span style={{ fontSize: '0.75rem', color: accent }}>-20%</span></button>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', maxWidth: 900, margin: '0 auto' }}>
            {(pricing?.tiers || []).map((tier, i) => (
              <div key={i} style={{ background: '#fff', border: `1px solid ${i === 1 ? primary : '#E5E7EB'}`, borderRadius: '1rem', padding: '2rem', display: 'flex', flexDirection: 'column', boxShadow: i === 1 ? `0 0 0 1px ${primary}` : 'none' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>{tier.name}</h3>
                <p style={{ color: '#6B7280', fontSize: '0.875rem', marginBottom: '1.5rem' }}>{tier.description}</p>
                <div style={{ marginBottom: '1.5rem' }}>
                  <span style={{ fontSize: '2.5rem', fontWeight: 800 }}>{billing === 'monthly' ? tier.monthlyPrice : tier.annualPrice}</span>
                  <span style={{ color: '#6B7280' }}>/month</span>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, flex: 1, marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {(tier.features || []).map((f, j) => (
                    <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9375rem' }}>
                      <svg style={{ color: accent, flexShrink: 0 }} width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a href={tier.ctaHref || '/signup'} style={{ display: 'block', textAlign: 'center', padding: '0.75rem', background: i === 1 ? primary : '#F9FAFB', color: i === 1 ? '#fff' : '#111827', border: i !== 1 ? '1px solid #E5E7EB' : 'none', borderRadius: '0.75rem', fontWeight: 600, textDecoration: 'none', transition: 'all 0.15s' }}>{tier.cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" style={{ padding: '5rem 0', background: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700 }}>{testimonials?.headline || 'What customers say'}</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {(testimonials?.cards || []).map((card, i) => (
              <div key={i} style={{ padding: '1.5rem', background: '#F9FAFB', borderRadius: '0.75rem', border: '1px solid #E5E7EB' }}>
                <div style={{ color: '#F59E0B', fontSize: '1rem', marginBottom: '1rem' }}>★★★★★</div>
                <p style={{ color: '#374151', fontStyle: 'italic', marginBottom: '1.5rem', lineHeight: 1.6 }}>"{card.quote}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: 40, height: 40, background: primary, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '0.875rem', flexShrink: 0 }}>{card.initials}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{card.name}</div>
                    <div style={{ color: '#6B7280', fontSize: '0.8125rem' }}>{card.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '5rem 0', background: `linear-gradient(135deg, ${primary}, #4338CA)` }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center', padding: '0 1.5rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#fff', marginBottom: '1rem' }}>{cta?.headline || 'Ready to get started?'}</h2>
          <p style={{ fontSize: '1.125rem', color: 'rgba(255,255,255,0.75)', marginBottom: '2rem' }}>{cta?.subtext || 'Start your free trial today.'}</p>
          <a href="/signup" style={{ display: 'inline-block', padding: '0.875rem 2.5rem', background: '#fff', color: primary, borderRadius: 12, fontWeight: 700, textDecoration: 'none' }}>{cta?.button || 'Start free trial'}</a>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#111827', color: '#9CA3AF', padding: '4rem 0 2rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.25rem', color: '#fff', marginBottom: '1rem' }}>{footer?.brand || 'Brand'}</div>
              <p style={{ color: '#6B7280', fontSize: '0.875rem', lineHeight: 1.6 }}>{footer?.tagline}</p>
            </div>
            {(footer?.cols || []).map((col, i) => (
              <div key={i}>
                <h4 style={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>{col.title}</h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {(col.links || []).map((link, j) => <li key={j}><a href={link.href} style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '0.875rem' }}>{link.label}</a></li>))}
                </ul>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid #1F2937', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <p style={{ fontSize: '0.875rem', color: '#4B5563' }}>{footer?.copyright}</p>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <a href="/privacy" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '0.875rem' }}>Privacy</a>
              <a href="/terms" style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: '0.875rem' }}>Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
