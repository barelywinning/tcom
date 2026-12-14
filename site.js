"use strict";
(function(){
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    menuButton.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
    nav.classList.toggle("is-open", !expanded);
  });
  const dropdowns = [...nav.querySelectorAll(".nav-dropdown")];
  dropdowns.forEach(dropdown => {
    dropdown.addEventListener("toggle", () => {
      if (dropdown.open) dropdowns.forEach(other => { if (other !== dropdown) other.open = false; });
    });
  });
  document.addEventListener("click", event => {
    dropdowns.forEach(dropdown => { if (dropdown.open && !dropdown.contains(event.target)) dropdown.open = false; });
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    const open = dropdowns.find(dropdown => dropdown.open);
    if (open) { open.open = false; if (!nav.classList.contains("is-open")) open.querySelector("summary").focus(); }
  });
  nav.addEventListener("click", event => {
    if (event.target.closest("a") && window.matchMedia("(max-width: 900px)").matches) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      nav.classList.remove("is-open");
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      nav.classList.remove("is-open");
      menuButton.focus();
    }
  });

function initAvalonCatalogue() {
  const search = document.querySelector("#norden-search");
  const filter = document.querySelector("#norden-category-filter");
  const grid = document.querySelector("#norden-product-grid");
  if (!search || !filter || !grid) return;
  const cards = [...grid.querySelectorAll(".norden-product-card")];
  const count = document.querySelector("#norden-results-count");
  const empty = document.querySelector("#norden-empty-state");
  const update = () => {
    const query = search.value.trim().toLowerCase();
    const category = filter.value;
    let visible = 0;
    cards.forEach(card => {
      const show = (!query || card.dataset.search.includes(query)) &&
        (category === "all" || card.dataset.category === category);
      card.hidden = !show;
      if (show) visible += 1;
    });
    count.textContent = `${visible} product famil${visible === 1 ? "y" : "ies"}`;
    empty.hidden = visible !== 0;
  };
  if (document.body.dataset.page === "planet") {
    const initialCategory = new URLSearchParams(window.location.search).get("category");
    if (initialCategory && [...filter.options].some(option => option.value === initialCategory)) {
      filter.value = initialCategory;
      update();
    }
    if (window.location.hash === "#catalogue") document.getElementById("catalogue")?.scrollIntoView();
  }
  search.addEventListener("input", update);
  filter.addEventListener("change", update);
  document.querySelectorAll("[data-category-link]").forEach(link => {
    link.addEventListener("click", () => {
      filter.value = link.dataset.categoryLink;
      update();
    });
  });
}


if (["avalon","planet","norden"].includes(document.body.dataset.page)) initAvalonCatalogue();
const form=document.getElementById("enquiry-form");if(form){const p=new URLSearchParams(location.search),f=form.elements,status=document.getElementById("enquiry-status");if([...f.topic.options].some(o=>o.value===p.get("topic")))f.topic.value=p.get("topic");f.product.value=(p.get("product")||"").slice(0,300);form.addEventListener("submit",async e=>{e.preventDefault();const d=new FormData(form);if(d.get("_gotcha"))return;const endpoint=form.dataset.endpoint;if(endpoint){try{const r=await fetch(endpoint,{method:"POST",body:d,headers:{Accept:"application/json"}});if(!r.ok)throw Error("Failed");status.textContent="Thank you. Your enquiry has been submitted.";form.reset()}catch{status.textContent="Could not submit. Please email sales@techfusiongulf.com."}return}const lines=[...d].filter(([k,v])=>k!=="_gotcha"&&v).map(([k,v])=>k+": "+v);location.href="mailto:sales@techfusiongulf.com?subject="+encodeURIComponent("TFG enquiry: "+d.get("topic"))+"&body="+encodeURIComponent(lines.join("\n"));status.textContent="Your email application should open. Send the message there to complete your enquiry.";});}
})();