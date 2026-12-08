<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;H01A&quot;,&quot;href&quot;:&quot;atc/H01A.md&quot;},{&quot;label&quot;:&quot;tesamorelin&quot;}]"></div>

# tesamorelin

- **generic name:** tesamorelin
- **ATC codes:** `H01AC06`
- **DrugBank:** [DB08869](https://go.drugbank.com/drugs/DB08869) · **PubChem:** [CID 56928011](https://pubchem.ncbi.nlm.nih.gov/compound/56928011)
- **groups:** approved, investigational

## About

Tesamorelin is a synthetic growth-hormone-releasing hormone used to treat HIV-associated lipodystrophy. It is given by subcutaneous injection. Tesamorelin is an approved medication, although one European Union product application was withdrawn.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q7705415](https://www.wikidata.org/wiki/Q7705415), [Wikipedia](https://en.wikipedia.org/wiki/Tesamorelin?oldid=1379748585) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| tesamorelin | parent | 5005.76 | C216H360N72O63S | PubChem | [56928011](https://pubchem.ncbi.nlm.nih.gov/compound/56928011) | GonzálezSales_2014_ACoP |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'VM (mg/L/day)' 1…</sub><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q95 — no SI value to build from</sub> | [GonzálezSales_2014_ACoP_reference](drugs/drug_tesamorelin/Tesamorelin_GonzlezSales2014ACoP_reference.md) | — | 1-compartment (no model) | 8 | Mario González-Sales et al., Population Pharmacokinetic and Pharmaco… (2014) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--blue">Simulated</span> | [GonzálezSales_2014_ACoP_GH](drugs/drug_tesamorelin/pd_Gonz_lezSales_2014_ACoP_GH.md) | growth hormone ← tesamorelin · indirect response — drug stimulates the production of growth hormone | — | Mario González-Sales et al., Population Pharmacokinetic and Pharmaco… (2014) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [GonzálezSales_2014_ACoP_IGF_1](drugs/drug_tesamorelin/pd_Gonz_lezSales_2014_ACoP_IGF_1.md) | insulin-like growth factor ← tesamorelin · indirect response — drug stimulates the production of insulin-like growth factor | — | Mario González-Sales et al., Population Pharmacokinetic and Pharmaco… (2014) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 20:13 | 4:47 | 1/0/0 | 2/0/0 | 0/0/0 | 61,237/18,347 | einfracz / qwen3.8-27b | 33 | 1/30 | 32/1 | 0 |

## Coverage

- **PubMed hits:** 5035 matched, 36 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `GonzálezSales_2014_ACoP.pdf` | Mario González-Sales et al., Population Pharmacokinetic and Pharmaco… (2014) | popPK | 10 |  |  | The paper explicitly presents a table of population pharmacokinetic parameter estimates (CL, V, Q, ka) for tesamorelin. |

<sub>queue written 2026-12-07 20:08 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Barry_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of vancomycin, not tesamorelin. |
| popPK | Barzel_2026 | irrelevant | 0 | 0 | The paper is a review of pharmacokinetic models for lysosomal enzymes (e.g., imiglucerase, vestronidase alfa) in lysosomal storage diseases and does not report any data for tesamorelin. |
| popPK | Bell_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for pirtobrutinib, not tesamorelin. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The study focuses on the population pharmacokinetics of rivaroxaban, not tesamorelin. |
| popPK | Clements_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for belantamab mafodotin, not tesamorelin. |
| popPK | Delavenne_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of rFIX-FP (albutrepenonacog alfa) for haemophilia B, not tesamorelin. |
| popPK | Fresquet-Molina_2025 | irrelevant | 0 | 0 | The paper is a systematic review of vancomycin pharmacokinetic models and does not contain data for tesamorelin. |
| popPK | González-Sales_2015 | irrelevant | 4 | 0 | The paper focuses on pharmacodynamic modeling of GH and IGF-1, using tesamorelin only as a fixed input function from a previous model, without reporting new quantitative PK parameters or values in the provided text. |
| popPK | González-Sales_2015_2 | irrelevant | 2 | 0 | The provided evidence consists of NONMEM code for a generic or unidentified drug (no mention of tesamorelin) and lacks the specific numeric parameter values required for extraction. |
| popPK | Hsu_2026 | irrelevant | 0 | 0 | The study is a methodological simulation of covariate identification using a model for dolutegravir (DTG), not tesamorelin. |
| popPK | Husheng_2026 | irrelevant | 0 | 0 | The paper is a review of population pharmacokinetics for vancomycin, not tesamorelin. |
| popPK | Jovanović_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for adalimumab, not tesamorelin. |
| popPK | Kang_2026 | irrelevant | 0 | 0 | The study evaluates population pharmacokinetic differences for multiple myeloma drugs (carfilzomib, lenalidomide, etc.) and does not mention or provide data for tesamorelin. |
| popPK | Khoei_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dolutegravir (DTG), not tesamorelin. |
| popPK | Kim_2026 | irrelevant | 0 | 0 | The study focuses on the population pharmacokinetics of the bevacizumab biosimilar CT-P16, not tesamorelin. |
| popPK | Kwack_2026 | irrelevant | 0 | 0 | The paper describes an automated PopPK modeling tool (PKGPT) using public datasets for warfarin, theophylline, and tobramycin, and does not contain data for tesamorelin. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for PF-06804103, not tesamorelin. |
| popPK | Makimura_2012 | irrelevant | 0 | 0 | This is a clinical efficacy study measuring metabolic and body composition outcomes (VAT, cIMT, lipids) rather than pharmacokinetic disposition parameters (CL, V, t1/2). |
| popPK | Nayak_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for marstacimab, not tesamorelin. |
| popPK | Soeorg_2026 | irrelevant | 0 | 0 | The paper is a pharmacokinetic-pharmacodynamic (PKPD) study focusing on the combination of meropenem and colistin/polymyxin B against *Acinetobacter baumannii* in vitro, with no mention of the subject drug tesamorelin. |
| popPK | Sunnåker_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for mitiperstat, not tesamorelin. |
| popPK | Suthahar_2026 | irrelevant | 0 | 0 | The paper is a systematic review of population pharmacokinetic models for 5-Fluorouracil (5-FU), not tesamorelin. |
| popPK | Tan_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for 5-fluorouracil, not for tesamorelin. |
| popPK | Teixeira_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of meloxicam (an NSAID) in dogs, not tesamorelin. |
| popPK | Tosca_2025 | irrelevant | 0 | 0 | This is a review paper discussing the application of Large Language Models to pharmacometrics workflows and contains no quantitative pharmacokinetic data or parameters for tesamorelin. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for polymyxin B, not tesamorelin. |
| popPK | Wanika_2026 | irrelevant | 0 | 0 | The paper is a methodological study using the Monolix Oral1 demo dataset (a generic simulated drug), not tesamorelin. |
| popPK | Xie_2026 | irrelevant | 0 | 0 | The paper is a review and simulation study focused exclusively on the antibiotic daptomycin, not tesamorelin. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for polymyxin B (PMB), not tesamorelin. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug iruplinalkib, not tesamorelin. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper is a systematic review regarding the population pharmacokinetics of imipenem, not tesamorelin. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of nivolumab, not tesamorelin. |
| popPK | van_2026 | irrelevant | 0 | 0 | The paper is a systematic review of the pharmacokinetics of immunoglobulins (IVIg/SCIg) and does not contain any data for tesamorelin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btesamorelin%5D&amp;body=Drug%3A%20tesamorelin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tesamorelin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 20:08 UTC</sub>
