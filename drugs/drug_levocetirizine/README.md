<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;R06A&quot;,&quot;href&quot;:&quot;atc/R06A.md&quot;},{&quot;label&quot;:&quot;levocetirizine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Levocetirizine_Hussein2005_nlmixr2lib&quot;,&quot;label&quot;:&quot;Hussein_2005_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_levocetirizine/Levocetirizine_Hussein2005_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

# levocetirizine

- **generic name:** levocetirizine
- **ATC codes:** `R06AE09`
- **DrugBank:** [DB06282](https://go.drugbank.com/drugs/DB06282) · **PubChem:** [CID 1549000](https://pubchem.ncbi.nlm.nih.gov/compound/1549000)
- **molar mass:** 388.89 g/mol (C21H25ClN2O3) — DrugBank
- **groups:** approved, investigational

## About

Levocetirizine is a second-generation antihistamine used to treat urticaria and seasonal allergic rhinitis. It is usually given by mouth, though topical forms also exist. The medication is widely used and available as a generic product.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q421091](https://www.wikidata.org/wiki/Q421091), [Wikipedia](https://en.wikipedia.org/wiki/Levocetirizine?oldid=1378628551) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| levocetirizine | parent | 388.89 | C21H25ClN2O3 | DrugBank | [1549000](https://pubchem.ncbi.nlm.nih.gov/compound/1549000) | Hussein_2005, Jeong_2024 |

## Start here

> **Hussein_2005_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> Atopic young children at high risk of developing asthma but not yet affected; enrolled in the ETAC (Early Treatment of the Atopic Child) randomized, double-blind, parallel-group, placebo-controlled trial. Concomitant exposures recorded at each visit included corticosteroids, penicillins, macrolides,, n = 343. [Run it in the simulator](drugs/drug_levocetirizine/Levocetirizine_Hussein2005_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_levocetirizine/Levocetirizine_Hussein2005_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="365.0" y1="18" x2="365.0" y2="58" stroke="#ddd"/><text x="365.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Jeong_2024 · V/F</text><circle cx="456.1" cy="30.0" r="4" fill="#ef6c00"><title>Jeong_2024 · V/F: 33.14 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Hussein_2005 · V1/F</text><circle cx="343.5" cy="46.0" r="4" fill="#66bb6a"><title>Hussein_2005 · V1/F: 7.54 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Hussein_2005_nlmixr2lib](drugs/drug_levocetirizine/Levocetirizine_Hussein2005_nlmixr2lib.md) | ▶ model + simulator | 1-compartment, oral | 3 | Hussein Z et al., Retrospective population pharmacokineti…, British journal of clinical… (2005) | [10.1111/j.1365-2125.2005.02242.x](https://doi.org/10.1111/j.1365-2125.2005.02242.x) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C7 apparent-parameter coherence violated (double correction)</sub> | [↳ reference](drugs/drug_levocetirizine/Levocetirizine_Hussein2005_reference.md) | — | 1-compartment (no model) | 6 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, transit3, transit4…</sub> | [Jeong_2024_nlmixr2lib](drugs/drug_levocetirizine/Levocetirizine_Jeong2024_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Jeong SH et al., Is Gender an Important Factor in the Pr…, Pharmaceutics (2024) | [10.3390/pharmaceutics16010146](https://doi.org/10.3390/pharmaceutics16010146) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [↳ reference](drugs/drug_levocetirizine/Levocetirizine_Jeong2024_reference.md) | — | 1-compartment (no model) | 1 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Simons_2005_reference](drugs/drug_levocetirizine/Levocetirizine_Simons2005_reference.md) | — | 1-compartment (no model) | 0 | Simons FE, Population pharmacokinetics of levoceti…, Pediatric allergy and immun… (2005) | [10.1111/j.1399-3038.2005.00240.x](https://doi.org/10.1111/j.1399-3038.2005.00240.x) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (monkey), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">monkey</span> | [Komatsu_2019_QTca](drugs/drug_levocetirizine/pd_Komatsu_2019_QTca.md) | QTca ← levocetirizine · direct linear effect | — | Komatsu R et al., Exposure-response analysis of drug-indu…, Journal of pharmacological… (2019) | [10.1016/j.vascn.2019.106606](https://doi.org/10.1016/j.vascn.2019.106606) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Shawky_2014_Acetylcholine_induced_relaxation_of_aortic_rings](drugs/drug_levocetirizine/pd_Shawky_2014_Acetylcholine_induced_relaxation_of_aortic_rings.md) | Acetylcholine-induced relaxation of aortic rings ← none · stimulation effect | — | Shawky NM et al., Levocetirizine ameliorates high fructos…, European journal of pharmac… (2014) | [10.1016/j.ejphar.2014.07.021](https://doi.org/10.1016/j.ejphar.2014.07.021) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=levocetirizine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| distribution | blood | `ALB` binder | DrugBank actor |
| metabolism | liver | `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: HRH1 (inhibitor), HRH1 (target), SLC22A11 (substrate).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 22:19 | 0:02 | 3/2/0 | 1/1/0 | 0/0/0 | 1,177/93 | einfracz / qwen3.8-27b | 4 | 0/4 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 11 returned
- **screened:** 6  ·  **relevant:** 6
- **records:** 5  ·  extracted 1  ·  needs review 2  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Komatsu_2019 | irrelevant | 0 | 0 | Levocetirizine is used only as a negative reference drug in a QT prolongation study, and no PK parameters are reported. |
| popPK | Melander_2025 | irrelevant | 3 | 3 | The study models cetirizine in breast milk; levocetirizine is only a comparator agent administered to one subject, with no separate PK parameters reported for it. |
| popPK | Moon_2020 | irrelevant | 4 | 0 | The study reports only non-compartmental AUC and Cmax equivalence ratios for a bioequivalence comparison, lacking compartmental PK parameters like clearance, volume, or half-life with volume. |
| popPK | Shawky_2014 | irrelevant | 0 | 0 | The study investigates the therapeutic effects of levocetirizine on insulin resistance and metabolic parameters in rats, but does not report any pharmacokinetic parameters (clearance, volume, half-life, etc.). |
| popPK | Wu_2005 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of levocetirizine's effect on eosinophil adhesion, reporting pharmacodynamic EC50 values rather than pharmacokinetic disposition parameters. |
| popPK | Zhou_2015_ACoP | irrelevant | 3 | 1 | The paper uses levocetirizine as one of several drugs to validate a PBPK model but does not provide specific quantitative parameter values (CL, V, etc.) for levocetirizine in the evidence, only stating they are within 1.5-fold of observed data. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blevocetirizine%5D&amp;body=Drug%3A%20levocetirizine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_levocetirizine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 21:17 UTC</sub>
