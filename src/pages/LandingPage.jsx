import React, { useState } from "react";
import { PHONE, WA } from "../config.js";
import { Header, Footer, Breadcrumbs } from "../components/Layout.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import EnquiryForm from "../components/EnquiryForm.jsx";

const noidaStyles = `
.noida2{--n-green:#086846;--n-dark:#103c2d;--n-bg:#f1f6ee;--n-line:#dce6dd;color:#16392e;background:white;font-family:inherit}
.noida2 *{box-sizing:border-box}.noida2 .n-wrap{max-width:1280px;width:calc(100% - 64px);margin:auto}
.noida2 .n-section{padding:72px 0}.noida2 .n-tint{background:var(--n-bg)}
.noida2 h1,.noida2 h2,.noida2 h3{color:#16392e;line-height:1.18;margin:0 0 16px;font-weight:750}
.noida2 h1{font-size:clamp(36px,4.2vw,60px);letter-spacing:-1.8px}
.noida2 h2{font-size:clamp(28px,3vw,39px);letter-spacing:-.7px}
.noida2 h3{font-size:19px}.noida2 p{font-size:16px;line-height:1.7;margin:0 0 15px;color:#52645c}
.noida2 strong{color:#16392e}.noida2 .n-eyebrow{font-size:13px;font-weight:800;letter-spacing:1.5px;color:var(--n-green);margin-bottom:12px}
.noida2 .n-center{text-align:center;max-width:850px;margin:0 auto 32px}.noida2 .n-button{display:inline-flex;align-items:center;justify-content:center;text-decoration:none;border:1px solid var(--n-green);background:var(--n-green);color:white;padding:12px 22px;min-height:46px;border-radius:7px;font-size:14px;font-weight:700;white-space:normal;cursor:pointer}
.noida2 .n-outline{background:transparent;color:var(--n-green)}.noida2 .n-actions{display:flex;gap:12px;flex-wrap:wrap;margin:24px 0}
.noida2 .n-hero{display:grid;grid-template-columns:45% 55%;background:#f1f6ed;overflow:hidden;padding:0;min-height:530px}
.noida2 .n-copy{padding:32px 30px 48px max(32px,calc((100vw - 1280px)/2));align-self:center}
.noida2 .n-crumb{font-size:13px;margin-bottom:42px;color:#52645c}.noida2 .n-hero-photo{position:relative;min-height:100%;border-radius:0 0 0 100px;overflow:hidden;background:#dce8dd}
.noida2 .n-hero-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.noida2 .n-highlight{background:var(--n-dark);color:white;padding:22px 0}.noida2 .n-highlight .n-wrap{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;text-align:center;font-weight:650}
.noida2 .n-highlight span{border-right:1px solid #52796a;padding:4px}.noida2 .n-highlight span:last-child{border:0}
.noida2 .n-split{display:grid;grid-template-columns:1fr 1.15fr;gap:50px;align-items:center}
.noida2 .n-intro-image{width:100%;height:440px;object-fit:cover;border-radius:16px}
.noida2 .n-benefits{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:24px}.noida2 .n-benefits div{padding:16px;border-radius:9px;background:#edf5ee}.noida2 .n-benefits h3{font-size:16px;margin-bottom:5px}.noida2 .n-benefits p{font-size:14px;margin:0}
.noida2 .n-filters{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:0 0 28px}.noida2 .n-filters button{border:1px solid #98b7a4;color:var(--n-green);background:white;border-radius:24px;padding:10px 18px;font:inherit;font-size:14px;cursor:pointer}.noida2 .n-filters button[aria-pressed=true]{color:white;background:var(--n-green);border-color:var(--n-green)}
.noida2 .n-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}.noida2 .n-grid .card{margin:0;overflow:hidden;border:1px solid var(--n-line);border-radius:14px;background:white;display:flex;flex-direction:column;box-shadow:0 6px 18px #103c2d0d}
.noida2 .n-grid .card>img{width:100%;height:235px;object-fit:cover;display:block}.noida2 .n-grid .card-body{padding:20px;flex:1;display:flex;flex-direction:column}.noida2 .n-grid .card-body .btn{margin-top:auto;align-self:flex-start}
.noida2 .n-location{display:flex;flex-direction:column;overflow:hidden;border-radius:13px;border:1px solid var(--n-line);background:white}.noida2 .n-location img{width:100%;height:210px;object-fit:cover}.noida2 .n-location>div{padding:22px;flex:1;display:flex;flex-direction:column}.noida2 .n-location .n-button{margin-top:auto;align-self:flex-start}
.noida2 .n-price{display:grid;grid-template-columns:1.1fr 1fr;gap:28px;align-items:start}.noida2 .n-table{border:1px solid var(--n-line);border-radius:12px;overflow:auto;background:white}.noida2 .n-table h3{color:white;background:var(--n-green);padding:16px;margin:0}.noida2 table{width:100%;border-collapse:collapse;text-align:left}.noida2 td,.noida2 th{padding:14px 12px;border-bottom:1px solid var(--n-line);font-size:14px}.noida2 th{background:#e7f1e7}.noida2 .n-note{font-size:13px;margin-top:16px}
.noida2 .n-ready{border-radius:14px;overflow:hidden;background:var(--n-dark);color:white}.noida2 .n-ready img{width:100%;height:230px;object-fit:cover;display:block}.noida2 .n-ready>div{padding:24px}.noida2 .n-ready h3,.noida2 .n-ready p,.noida2 .n-ready strong{color:white}.noida2 .n-white{background:white;border-color:white;color:var(--n-green)}
.noida2 .n-faq-layout{display:grid;grid-template-columns:1.1fr 1fr;gap:32px;align-items:start}.noida2 details{border:1px solid var(--n-line);border-radius:8px;margin-bottom:10px;overflow:hidden;background:white}.noida2 summary{cursor:pointer;padding:16px;font-weight:700;list-style:none;display:flex;justify-content:space-between;gap:12px}.noida2 summary::-webkit-details-marker{display:none}.noida2 summary::after{content:'+';font-size:20px;color:var(--n-green)}.noida2 details[open] summary{background:var(--n-green);color:white}.noida2 details[open] summary::after{content:'−';color:white}.noida2 details p{padding:16px;margin:0}
.noida2 .n-form{background:var(--n-bg);border:1px solid var(--n-line);border-radius:14px;padding:26px}.noida2 .n-cta{display:grid;grid-template-columns:55% 45%;overflow:hidden;border-radius:16px;background:var(--n-dark);margin-bottom:60px}.noida2 .n-cta>div{padding:38px}.noida2 .n-cta h2,.noida2 .n-cta strong,.noida2 .n-cta p{color:white}.noida2 .n-cta img{width:100%;height:100%;min-height:280px;object-fit:cover}
.noida2 a:focus-visible,.noida2 button:focus-visible,.noida2 summary:focus-visible{outline:3px solid #d5b267;outline-offset:3px}.noida2 #projects,.noida2 #enquire,.noida2 #noida-price{scroll-margin-top:100px}
@media(max-width:950px){.noida2 .n-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.noida2 .n-split{gap:25px}.noida2 .n-highlight .n-wrap{font-size:13px}}
@media(max-width:700px){.noida2 .n-wrap{width:calc(100% - 32px)}.noida2 .n-section{padding:42px 0}.noida2 .n-hero,.noida2 .n-split,.noida2 .n-price,.noida2 .n-faq-layout,.noida2 .n-cta{grid-template-columns:1fr;gap:22px}.noida2 .n-copy{padding:25px 18px}.noida2 .n-crumb{margin-bottom:24px}.noida2 .n-hero-photo{height:300px;border-radius:0}.noida2 .n-highlight .n-wrap{grid-template-columns:1fr 1fr;text-align:left}.noida2 .n-highlight span{border:0}.noida2 .n-grid{grid-template-columns:1fr}.noida2 .n-intro-image{height:300px}.noida2 .n-benefits{gap:10px}.noida2 .n-cta>div{padding:24px}.noida2 .n-cta img{height:240px;min-height:0}.noida2 .n-form{padding:18px}}
`;

function Noida2BhkPage({ page }) {
  const matches = page.matches();
  const alternatives = page.alternatives ? page.alternatives() : [];
  const [filter, setFilter] = useState("all");
  const live = p => p.status === "Ongoing" || p.status === "New Launch";
  const visible = matches.filter(p => filter === "all" || (filter === "ongoing" ? live(p) : p.status === "Completed"));
  const sector = (num) => matches.filter(p => new RegExp("sector\\s*"+num+"(?:\\b|$)", "i").test(p.location || ""));
  const sector150 = sector("150");
  const sector119 = sector("119");
  const sector93 = sector("93A");
  const featured = sector150[0] || matches.find(live) || matches[0];
  const completed = matches.find(p => p.status === "Completed") || featured;
  const photo = (p) => p && p.images && p.images.hero;
  const renderPhoto = (p, className, eager = false) => photo(p) ? <img className={className} src={photo(p)} alt={p.name + ", " + p.location} loading={eager ? "eager" : "lazy"} decoding="async" /> : null;
  const faq = [
    ["What is the price of a 2 BHK flat in Noida?", "The price varies by sector, apartment size, developer, amenities and possession status. Contact our team for current project-specific pricing and availability."],
    ["Which sector is best for buying a 2 BHK flat in Noida?", "Sector 150, Sector 119 and locations near Noida Expressway are worth exploring. The right location depends on your budget, workplace connectivity and lifestyle requirements."],
    ["Are ready-to-move 2 BHK flats available in Noida?", "Completed residential developments may offer ready-to-move or resale apartments. Confirm current availability before scheduling a property visit."],
    ["Which Eldeco projects offer 2 BHK apartments in Noida?", matches.length ? matches.map(p=>p.name).join(", ") + " are listed with 2 BHK configurations. Contact our team to confirm current inventory." : "Contact our team to confirm current inventory."],
    ["Is Eldeco Live By The Greens an option for buying a 2 BHK apartment?", "Review its floor plans, pricing, amenities and current possession schedule before making a decision."],
    ["What should I check before buying a 2 BHK apartment in Noida?", "Check applicable RERA registration, property documents, carpet area, total purchase cost, construction or possession status and connectivity to essential facilities."]
  ];
  return <>
    <Header />
    <main className="noida2">
      <style>{noidaStyles}</style>
      <section className="n-hero">
        <div className="n-copy">
          <div className="n-crumb"><a href="/">Home</a> / Noida / 2 BHK Flats in Noida</div>
          <p className="n-eyebrow">DISCOVER YOUR IDEAL HOME IN NOIDA</p>
          <h1>2 BHK Flats in Noida</h1>
          <p>Explore thoughtfully designed <strong>2 BHK apartments in Noida</strong> that bring together modern living, functional layouts and convenient connectivity. Discover Eldeco residential projects across established neighbourhoods, compare property options and find a home that matches your lifestyle and budget.</p>
          <div className="n-actions"><a className="n-button" href="#projects">Explore Projects</a><a className="n-button n-outline" href="#noida-price">Get Price Details</a></div>
          <a href={`tel:+91${PHONE}`}><strong>Call: +91 {PHONE}</strong></a>
        </div>
        <div className="n-hero-photo">{renderPhoto(featured, "", true)}</div>
      </section>
      <div className="n-highlight"><div className="n-wrap"><span>Premium Apartments</span><span>Prime Residential Locations</span><span>Ready-to-Move Options</span><span>Modern Lifestyle Amenities</span></div></div>
      <section className="n-section"><div className="n-wrap n-split">
        <div>{renderPhoto(completed, "n-intro-image")}</div>
        <div><p className="n-eyebrow">YOUR NEXT HOME IN NOIDA</p><h2>Why Choose a 2 BHK Flat in Noida?</h2>
          <p>If you are planning to <strong>buy a 2 BHK flat in Noida</strong>, the city offers a variety of residential options for working professionals, young couples and growing families. Its planned infrastructure, metro network, expressway connectivity and proximity to employment hubs make it an attractive residential destination in Delhi NCR.</p>
          <p>Homebuyers can explore <strong>2 BHK flats for sale in Noida</strong> across different locations and budgets, including Eldeco developments in Sector 150, Sector 119 and the Noida Expressway region.</p>
          <div className="n-benefits">{[["Excellent Connectivity","Metro stations, expressways and major roads."],["Green Neighbourhoods","Selected sectors offer parks and planned communities."],["Social Infrastructure","Schools, hospitals and everyday conveniences."],["Long-Term Potential","Evaluate emerging infrastructure and employment hubs."]].map(([title,desc])=><div key={title}><h3>{title}</h3><p>{desc}</p></div>)}</div>
        </div>
      </div></section>
      <section id="projects" className="n-section n-tint"><div className="n-wrap">
        <div className="n-center"><p className="n-eyebrow">EXPLORE ELDECO RESIDENCES</p><h2>Featured 2 BHK Projects in Noida</h2><p>Discover <strong>Eldeco 2 BHK flats in Noida</strong> across {matches.length} listed residential developments. Compare locations, configurations, possession status and availability before deciding.</p></div>
        <div className="n-filters">{[["all","All Projects"],["ongoing","Ongoing / New Launch"],["completed","Completed Projects"]].map(([id,label])=><button type="button" key={id} aria-pressed={filter===id} onClick={()=>setFilter(id)}>{label}</button>)}</div>
        {visible.length ? <div className="n-grid">{visible.map(p=><ProjectCard key={p.slug} p={p}/>)}</div> : <p>No projects match this filter.</p>}
        <p className="n-note">Prices are on request. Completed projects may have resale opportunities, subject to availability.</p>
        {alternatives.length > 0 && <><h3>{page.altHeading}</h3><div className="n-grid">{alternatives.map(p=><ProjectCard key={p.slug} p={p}/>)}</div></>}
      </div></section>
      <section className="n-section"><div className="n-wrap"><div className="n-center"><p className="n-eyebrow">EXPLORE PRIME LOCATIONS</p><h2>Best Locations to Buy 2 BHK Flats in Noida</h2><p>Consider daily travel, neighbourhood facilities, property prices and possession timelines when selecting your home.</p></div>
        <div className="n-grid">
          <article className="n-location">{renderPhoto(sector150[0] || featured)}<div><h3>Sector 150, Noida</h3><p>Buyers searching for <strong>2 BHK flats in Sector 150 Noida</strong> can explore Eldeco Live By The Greens and evaluate layouts, amenities and connectivity to the Noida–Greater Noida Expressway.</p><a className="n-button" href="#projects" onClick={()=>setFilter("all")}>Explore Projects</a></div></article>
          <article className="n-location">{renderPhoto(sector119[0])}<div><h3>Sector 119, Noida</h3><p>Those looking for <strong>2 BHK flats in Sector 119 Noida</strong> can explore established residential communities including Eldeco Aamantran, Eldeco Edge and Eldeco Inspire, subject to current resale availability.</p><a className="n-button" href="#projects" onClick={()=>setFilter("all")}>Explore Projects</a></div></article>
          <article className="n-location">{renderPhoto(sector93[0])}<div><h3>Noida Expressway</h3><p>Homebuyers exploring <strong>2 BHK flats near Noida Expressway</strong>, including Sector 93A, can compare residential communities, workplace connectivity and neighbourhood facilities.</p><a className="n-button" href="#enquire">Enquire Now</a></div></article>
        </div>
      </div></section>
      <section className="n-section n-tint" id="noida-price"><div className="n-wrap">
        <div className="n-center"><p className="n-eyebrow">PRICE GUIDE &amp; AVAILABILITY</p><h2>2 BHK Flat Price in Noida</h2><p>The <strong>2 BHK flat price in Noida</strong> depends on location, carpet area, floor, amenities, construction status and market conditions. Compare total acquisition cost, including stamp duty, registration and maintenance deposits.</p></div>
        <div className="n-price"><div><div className="n-table"><h3>2 BHK Flats in Noida – Price Overview</h3><table><thead><tr><th>Location</th><th>Project Status</th><th>Price</th></tr></thead><tbody>{matches.map(p=><tr key={p.slug}><td>{p.location}</td><td>{p.status}</td><td>On Request</td></tr>)}</tbody></table></div><p className="n-note">Contact our team for the latest <strong>Eldeco 2 BHK flat price</strong>, floor plans and actual inventory.</p></div>
        <article className="n-ready">{renderPhoto(completed)}<div><h3>Ready-to-Move 2 BHK Flats in Noida</h3><p>Explore <strong>2 BHK ready-to-move flats in Noida</strong> within completed residential developments. Check property documents, occupancy certificate, maintenance charges and condition before purchasing.</p><a className="n-button n-white" href="#enquire">Check Price &amp; Availability</a></div></article></div>
      </div></section>
      <section className="n-section"><div className="n-wrap"><div className="n-center"><h2>Frequently Asked Questions</h2><p>Get answers to common questions about 2 BHK flats in Noida, Eldeco projects, pricing and the buying process.</p></div>
      <div className="n-faq-layout"><div>{faq.map(([q,a],i)=><details key={q} open={i===0 ? true : undefined}><summary>{q}</summary><p>{a}</p></details>)}</div><aside id="enquire" className="n-form"><h2>Enquire Now</h2><p>Planning to <strong>buy a 2 BHK flat in Noida</strong>? Get assistance with project information, prices, layouts and site visits.</p><EnquiryForm project={page.h1}/><p className="n-note"><a href={`tel:+91${PHONE}`}>Call +91 {PHONE}</a> · <a href={`https://wa.me/${WA}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></p></aside></div>
      </div></section>
      <section className="n-wrap n-cta"><div><h2>Find Your Ideal 2 BHK Home in Noida</h2><p>Explore <strong>Eldeco residential projects in Noida</strong> and find property options that suit your lifestyle, location preferences and budget.</p><div className="n-actions"><a className="n-button n-white" href="#enquire">Enquire Now</a><a className="n-button" href={`https://wa.me/${WA}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></div><p className="n-note">Independent authorised channel partner; not the official developer website. Project information and availability are subject to verification.</p></div>{renderPhoto(featured)}</section>
    </main>
    <Footer />
  </>;
}

// All other landing pages retain the existing shared template.
export default function LandingPage({ page }) {
  if (page.slug === "2-bhk-flats-in-noida") return <Noida2BhkPage page={page} />;
  const matches = page.matches();
  const alternatives = page.alternatives ? page.alternatives() : [];
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="wrap">
            <span className="badge badge-alt">Authorized Channel Partner</span>
            <h1>{page.h1}</h1>
            <p className="lead">{page.lead}</p>
            <a className="btn btn-primary" href="#projects">View Projects</a>{" "}
            <a className="btn btn-wa" href={`https://wa.me/${WA}`} target="_blank" rel="noopener">Chat on WhatsApp</a>
          </div>
        </section>
        <div className="wrap">
          <Breadcrumbs items={[["Home", "/"], [page.h1, ""]]} />
        </div>
        <section>
          <div className="wrap" dangerouslySetInnerHTML={{ __html: page.intro(matches) }} />
        </section>
        <section id="projects">
          <div className="wrap">
            <h2>{page.matchHeading}</h2>
            {matches.length > 0 ? (
              <div className="grid">
                {matches.map((p) => (
                  <ProjectCard key={p.slug} p={p} />
                ))}
              </div>
            ) : (
              <p>{page.emptyText}</p>
            )}
          </div>
        </section>
        {alternatives.length > 0 && (
          <section>
            <div className="wrap">
              <h2>{page.altHeading}</h2>
              <div className="grid">
                {alternatives.map((p) => (
                  <ProjectCard key={p.slug} p={p} />
                ))}
              </div>
            </div>
          </section>
        )}
        <section id="enquire">
          <div className="wrap two-col">
            <div>
              <h2>Enquire Now</h2>
              <p>Tell us which Eldeco project you're considering — we'll reply on WhatsApp with the latest price, floor plans and availability.</p>
              <p>
                📞 Call: <a href={`tel:+91${PHONE}`}>+91 {PHONE}</a>
                <br />
                💬 WhatsApp: <a href={`https://wa.me/${WA}`} target="_blank" rel="noopener">Chat now</a>
              </p>
            </div>
            <aside>
              <EnquiryForm project={page.h1} />
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
