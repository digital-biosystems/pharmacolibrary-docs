<!-- Icons: Tabler Icons v3.50.0, MIT licence, (c) Paweł Kuna, https://tabler.io/icons -->
### Pharmacolibrary Explorer

# Mechanistic pharmacology from the literature, open and runnable.
Built for model-informed drug development, precision dosing research and teaching.

<form class="pk-home-search" role="search" onsubmit="location.hash = '#/query?ask=' + encodeURIComponent(this.q.value); return false;">
  <input name="q" type="search" placeholder="A drug, brand name, gene or question: Glucophage, CYP2C19, metformin in kidney disease" aria-label="Search drugs, genes and models">
  <button type="submit"><svg class="pk-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg> Search</button>
</form>

<p class="pk-home-try">Try:
  <a href="#/query?ask=clopidogrel%20CYP2C19">Clopidogrel and CYP2C19</a>
  <a href="#/query?ask=clearance%20of%20midazolam%20in%20children">Midazolam clearance in children</a>
  <a href="#/sites?drugs=ibuprofen">Where is ibuprofen metabolised?</a>
  <a href="#/sites?drugs=simvastatin,clopidogrel">Do simvastatin and clopidogrel share enzymes?</a>
</p>

## I am ...
<div class="pk-home-cards pk-home-roles">
  <div class="pk-home-card">
    <b><svg class="pk-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 3v18h18"/><path d="M7 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M17 7a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M12 15a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M10.16 10.62l2.34 2.88"/><path d="M15.088 13.328l2.837 -4.586"/></svg> Pharmacometricians</b>
    <span>Population PK, PD and PGx models extracted from the literature, with covariates, variability and a reproduction check against each paper.</span>
    <ul>
      <li><a href="#/drugs/drug_metformin/?id=parameters-across-studies">Compare clearance and volume across metformin popPK models</a></li>
      <li><a href="#/drugs/drug_metformin/Metformin_Mak2023_focei_estimates?tab=Simulation">Simulate a curated metformin model</a></li>
    </ul>
  </div>
  <div class="pk-home-card">
    <b><svg class="pk-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 4h-1a2 2 0 0 0 -2 2v3.5a5.5 5.5 0 0 0 11 0v-3.5a2 2 0 0 0 -2 -2h-1"/><path d="M8 15a6 6 0 1 0 12 0v-3"/><path d="M11 3v2"/><path d="M6 3v2"/><path d="M18 10a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/></svg> Clinicians</b>
    <span>What the published evidence says about genotype, interactions and special populations. An evidence summary, not a dosing tool.</span>
    <ul>
      <li><a href="#/drugs/drug_clopidogrel/pgx_Jung_2024_CYP2C19_Q45?tab=Simulation">Clopidogrel in a CYP2C19 poor metabolizer</a></li>
      <li><a href="#/sites?drugs=simvastatin,clopidogrel">Check shared enzymes and transporters (simvastatin, clopidogrel)</a></li>
    </ul>
  </div>
  <div class="pk-home-card">
    <b><svg class="pk-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 3l6 0"/><path d="M10 9l4 0"/><path d="M10 3v6l-4 11a.7 .7 0 0 0 .5 1h11a.7 .7 0 0 0 .5 -1l-4 -11v-6"/></svg> Drug and pharma scientists</b>
    <span>Parameter ranges by therapeutic class, PBPK building blocks and models you can drop into your own pipelines.</span>
    <ul>
      <li><a href="#/atc/README">Browse by ATC class</a></li>
      <li><a href="#/atc/C10A">Compare a drug class: statins</a></li>      
    </ul>
  </div>
  <div class="pk-home-card">
    <b><svg class="pk-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M22 9l-10 -4l-10 4l10 4l10 -4v6"/><path d="M6 10.6v5.4a6 3 0 0 0 12 0v-5.4"/></svg> Students and curious readers</b>
    <span>See where a medicine goes in the body and why two people can respond to the same dose differently.</span>
    <ul>
      <li><a href="#/drugs/drug_allopurinol/Allopurinol_Wright2024_reference?tab=Simulation">Pharmacokinetics: how allopurinol moves through the body</a></li>
      <li><a href="#/drugs/drug_allopurinol/pd_Wen_2023_SU?tab=Simulation">Pharmacodynamics: how allopurinol lowers serum urate</a></li>
      <li><a href="#/sites?drugs=tolvaptan,telmisartan,hydrochlorothiazide,cilazapril,allopurinol">ADME sites and potential interactions: five drugs taken together</a></li>
    </ul>
  </div>
</div>

## Demo (pharmacokinetics and site interaction of active metabolite of clopidogrel)
<div class="pk-disclaimer" role="note">Research data extracted by software from published papers. Not clinically validated; not for dosing decisions.</div>
<div class="pk-demo">
  <div class="pk-demo-sim" data-paramsurl="drugs/drug_clopidogrel/Clopidogrel_Jung2024_PGx_CYP2C19/Clopidogrel_Jung2024_PGx_CYP2C19_params.json" data-dosemg="75" data-metaurl="assets/fmu/PK_3M_3C.vr.json" data-wasmurl="assets/fmu/PK_3M_3C.js" data-observable="C_M1" data-model="PK clopidogrel" data-source="Jung et al. 2024" data-record="#/drugs/drug_clopidogrel/pgx_Jung_2024_CYP2C19_Q45?tab=Simulation"></div>
  <div class="pk-demo-anat" data-drug="clopidogrel" data-open-drugs="clopidogrel,hydrochlorothiazide,telmisartan,allopurinol"></div>
</div>

<p class="pk-demo-note">Left: the active metabolite, clopidogrel H4, on a logarithmic axis over 5 days of daily dosing. The dashed grey curve is a normal metabolizer at the paper's 75 mg a day; the blue curve starts as a CYP2C19 poor metabolizer at the same dose. Change the dose or phenotype to see Cmax and AUC respond. Right: the body sites with evidence for this drug. <a href="#/drugs/drug_clopidogrel/pgx_Jung_2024_CYP2C19_Q45?tab=Simulation">Open the full simulator</a> for every parameter, the paper's phenotype values and the model downloads (Modelica, FMU).</p>


<div class="pklg">
<div class="tiles"><div class="tile"><i>Drugs and toxins with records</i><b>{{drugs}}</b><em>{{drugs_only}} drugs · {{toxins_only}} toxins with at least one record that was not rejected</em></div>
<div class="tile"><i>popPK · PD · PGx records</i><b>{{popPK}} · {{PD}} · {{PGx}}</b><em>population pharmacokinetics · pharmacodynamics · pharmacogenomics records after validation and review, rejected ones not counted; PD per response, PGx per paper and gene</em></div>
<div class="tile"><i>Papers behind the records</i><b>{{papers_records}}</b><em>distinct papers (by DOI) with at least one such record</em></div><div class="tile"><i>Parameter values</i><b>{{parameters}}</b><em>values with units of the counted records (rejected ones not counted)</em></div></div>

{{numbers_table}}

<p class="pnote">What each row counts, and how it relates to the Zenodo research dataset: <a href="#/pipeline">About</a>.</p>
</div>

<p class="pk-home-foot">Cite: Kulhanek T. et al., <a href="https://doi.org/10.3384/ecp21861" target="_blank" rel="noopener">Pharmacolibrary-Free Library to Model Pharmacology</a>, Modelica Conferences 2025 · Licences: <a href="#/data?id=licences">code BSD 3-Clause, content CC BY 4.0, third-party data under its own terms</a> · ATC/DDD: <a href="https://atcddd.fhi.no/" target="_blank" rel="noopener">WHO Collaborating Centre for Drug Statistics Methodology</a> · Source: <a href="https://github.com/pharmacolibrary/pharmacolibrary.github.io" target="_blank" rel="noopener">GitHub</a> · Questions and problems: <a href="#/issues">issues</a> · Built {{built_at}}</p>
