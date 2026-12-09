<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;R06A&quot;,&quot;href&quot;:&quot;atc/R06A.md&quot;},{&quot;label&quot;:&quot;cetirizine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Cetirizine_Liu2024_nlmixr2lib&quot;,&quot;label&quot;:&quot;Liu_2024_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cetirizine/Cetirizine_Liu2024_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cetirizine_Melander2025_reference&quot;,&quot;label&quot;:&quot;Melander_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cetirizine/Cetirizine_Melander2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Ols_n_2008_wheal_formation&quot;,&quot;label&quot;:&quot;Ols\u00e9n_2008 \u00b7 wheal formation&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_cetirizine/pd_Ols_n_2008_wheal_formation.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# cetirizine

- **generic name:** cetirizine
- **ATC codes:** `R06AE07`, `S01GX12`
- **DrugBank:** [DB00341](https://go.drugbank.com/drugs/DB00341) · **PubChem:** [CID 2678](https://pubchem.ncbi.nlm.nih.gov/compound/2678)
- **molar mass:** 388.888 g/mol (C21H25ClN2O3) — DrugBank
- **groups:** approved, investigational

## About

Cetirizine is a second-generation antihistamine used to treat allergic rhinitis, urticaria, and other allergic conditions. It is taken by mouth in forms such as tablets or syrup, and is well absorbed.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q423075](https://www.wikidata.org/wiki/Q423075), [Wikipedia](https://en.wikipedia.org/wiki/Cetirizine?oldid=1385022104) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| cetirizine | parent | 388.888 | C21H25ClN2O3 | DrugBank | [2678](https://pubchem.ncbi.nlm.nih.gov/compound/2678) | Gupta_2006, Hussein_2002_PAGE, Hussein_2005, Liu_2024, Melander_2025, Pitsiu_2004, Urien_1999 |
| levocetirizine | metabolite | 388.892 | C21H25ClN2O3 | PubChem | [1549000](https://pubchem.ncbi.nlm.nih.gov/compound/1549000) | Hussein_2005 |

## Start here

> **Liu_2024_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> Children with allergic diseases (allergic rhinitis, urticaria, asthma and others) prescribed oral cetirizine; normal hepatic and renal function by inclusion criteria., n = 63. [Run it in the simulator](drugs/drug_cetirizine/Cetirizine_Liu2024_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_cetirizine/Cetirizine_Liu2024_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Liu_2024_nlmixr2lib](drugs/drug_cetirizine/Cetirizine_Liu2024_nlmixr2lib.md) | ▶ model + simulator | 1-compartment, oral | 3 | Liu W et al., Model-based exploration of the rational…, Frontiers in pharmacology (2024) | [10.3389/fphar.2024.1322788](https://doi.org/10.3389/fphar.2024.1322788) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states milk</sub> | [Melander_2025_nlmixr2lib](drugs/drug_cetirizine/Cetirizine_Melander2025_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Melander E et al., Population pharmacokinetic modelling of…, Basic & clinical pharmacolo… (2025) | [10.1111/bcpt.14100](https://doi.org/10.1111/bcpt.14100) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: T1_cmax</sub> | [↳ reference](drugs/drug_cetirizine/Cetirizine_Melander2025_reference.md) | ▶ model + simulator | 1-compartment, oral | 5 |  |  |
| <span class="pk-rf" hidden data-species="pig" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (pig), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">pig</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Gupta_2006_reference](drugs/drug_cetirizine/Cetirizine_Gupta2006_reference.md) | — | 1-compartment (no model) | 2 | Gupta A et al., Stereoselective pharmacokinetics of cet…, Biopharmaceutics & drug dis… (2006) | [10.1002/bdd.509](https://doi.org/10.1002/bdd.509) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Hussein_2002_PAGE_reference](drugs/drug_cetirizine/Cetirizine_Hussein2002_reference.md) | — | 1-compartment (no model) | 0 | Ziad Hussein et al., Retrospective Population Pharmacokineti…, PAGE (2002) | — |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C7 apparent-parameter coherence violated (double correction)</sub> | [Hussein_2005_reference](drugs/drug_cetirizine/Cetirizine_Hussein2005_reference.md) | — | 1-compartment (no model) | 4 | Hussein Z et al., Retrospective population pharmacokineti…, British journal of clinical… (2005) | [10.1111/j.1365-2125.2005.02242.x](https://doi.org/10.1111/j.1365-2125.2005.02242.x) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Pitsiu_2004_reference](drugs/drug_cetirizine/Cetirizine_Pitsiu2004_reference.md) | — | 1-compartment (no model) | 2 | Pitsiu M et al., Retrospective population pharmacokineti…, British journal of clinical… (2004) | [10.1046/j.1365-2125.2003.02017.x](https://doi.org/10.1046/j.1365-2125.2003.02017.x) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Simons_2005_reference](drugs/drug_cetirizine/Cetirizine_Simons2005_reference.md) | — | 1-compartment (no model) | 0 | Simons FE, Population pharmacokinetics of levoceti…, Pediatric allergy and immun… (2005) | [10.1111/j.1399-3038.2005.00240.x](https://doi.org/10.1111/j.1399-3038.2005.00240.x) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Urien_1999_reference](drugs/drug_cetirizine/Cetirizine_Urien1999_reference.md) | — | 1-compartment (no model) | 0 | Urien S et al., A pharmacokinetic-pharmacodynamic model…, International journal of cl… (1999) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span> | [Olsén_2008_wheal_formation](drugs/drug_cetirizine/pd_Ols_n_2008_wheal_formation.md) | histamine-induced cutaneous wheal formation ← cetirizine · direct Emax (saturable) effect | ▶ model + simulator | Olsén L et al., Cetirizine in horses: pharmacokinetics…, Veterinary journal (London,… (2008) | [10.1016/j.tvjl.2007.03.026](https://doi.org/10.1016/j.tvjl.2007.03.026) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Urien_1999_flare](drugs/drug_cetirizine/pd_Urien_1999_flare.md) | flare ← cetirizine · indirect response — drug inhibits the production of flare | model (no simulator) | Urien S et al., A pharmacokinetic-pharmacodynamic model…, International journal of cl… (1999) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Urien_1999_wheal](drugs/drug_cetirizine/pd_Urien_1999_wheal.md) | wheal ← cetirizine · indirect response — drug inhibits the production of wheal | model (no simulator) | Urien S et al., A pharmacokinetic-pharmacodynamic model…, International journal of cl… (1999) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=cetirizine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor/substrate | DrugBank actor |
| metabolism | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inhibitor/substrate | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor/substrate | DrugBank actor |

<sub>Actors without a tissue in the table: HRH1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 08:23 | 0:42 | 3/6/0 | 3/0/0 | 0/0/0 | 20,987/6,924 | einfracz / qwen3.8-27b | 4 | 0/4 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 14 matched, 14 returned
- **screened:** 8  ·  **relevant:** 8
- **records:** 9  ·  extracted 1  ·  needs review 2  ·  rejected 6  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hussein_2002_PAGE.pdf` | Ziad Hussein et al., Retrospective Population Pharmacokineti…, PAGE (2002) | popPK | 10 |  |  | The paper reports quantitative population pharmacokinetic parameters (CL/F and V/F) for cetirizine in pediatric humans, including specific equations and population mean values present in the text. |

<sub>queue written 2026-12-08 08:23 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Desager_1995 | irrelevant | 2 | 0 | This is a review article summarizing PK-PD relationships for multiple antihistamines, including cetirizine, but it does not report original quantitative disposition parameters (CL, V, etc.) for cetirizine in the provided text. |
| popPK | Gera_2013 | irrelevant | 0 | 0 | The study is a mechanistic in vitro investigation of a cetirizine conjugate's receptor binding and vascular effects, reporting no pharmacokinetic disposition parameters for cetirizine. |
| popPK | Ino_2014 | relevant | 4 | 5 | The study reports non-compartmental PK parameters (Cmax, AUC, t1/2) for levocetirizine (the active enantiomer of cetirizine) in humans, but lacks compartmental model parameters (CL, V, Q) and focuses on bioequivalence rather than population PK modeling. |
| popPK | Lee_2016_PAGE | irrelevant | 1 | 0 | The paper is an in-vitro permeability study (Caco-2) and PBPK setup, not a pharmacokinetic study reporting disposition parameters like clearance or volume for cetirizine. |
| popPK | Liu_2024 | relevant | 10 | 2 | The study develops a population PK model for cetirizine in children, but the specific numeric parameter estimates (CL, V, Ka) are located in Supplementary Table S1, which is not included in the provided evidence. |
| popPK | Macente_2025_PAGE | irrelevant | 5 | 0 | Cetirizine is one of five drugs used to validate a lactation PBPK model, and no specific numeric PK parameters for cetirizine are provided in the text. |
| popPK | Nauwelaerts_2023_PAGE | irrelevant | 2 | 0 | The paper is a PBPK modeling study focused on drug transfer to human milk, reporting only M/P ratios and infant doses for cetirizine without specific disposition parameters like CL or Vd. |
| popPK | Olsén_2008 | relevant | 8 | 3 | The study reports PK parameters for cetirizine in horses, but only provides half-life and trough concentrations, lacking explicit clearance, volume, or rate constants. |
| popPK | Paine_2022 | relevant | 10 | 0 | The study reports a population PK model for cetirizine in horses, but the specific numeric parameter values are not present in the provided evidence. |
| popPK | Zhang_2020 | irrelevant | 0 | 0 | The study is a pharmacodynamic evaluation of allergic rhinitis in rats where cetirizine is used only as a positive control, with no pharmacokinetic parameters reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcetirizine%5D&amp;body=Drug%3A%20cetirizine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cetirizine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 08:23 UTC</sub>
