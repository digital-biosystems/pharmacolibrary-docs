<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;P01B&quot;,&quot;href&quot;:&quot;atc/P01B.md&quot;},{&quot;label&quot;:&quot;artenimol&quot;}]"></div>

# artenimol

- **generic name:** artenimol
- **ATC codes:** `P01BE05`, `P01BF05`
- **DrugBank:** [DB11638](https://go.drugbank.com/drugs/DB11638) · **PubChem:** none
- **groups:** approved, investigational

## About

Artenimol is an antimalarial medication used to treat malaria. It is given orally as film-coated or soluble tablets. This compound serves as a common intermediate in manufacturing other antimalarial treatments.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q5276420](https://www.wikidata.org/wiki/Q5276420), [Wikipedia](https://en.wikipedia.org/wiki/Dihydroartemisinin?oldid=1369637980) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| artenimol (dihydroartemisinin) | parent | 284.352 | C15H24O5 | PubChem | [3000518](https://pubchem.ncbi.nlm.nih.gov/compound/3000518) | Chotsiri_2017, Kang_2024 |
| artesunate | metabolite | 384.425 | C19H28O8 | PubChem | [6917864](https://pubchem.ncbi.nlm.nih.gov/compound/6917864) | Kang_2024 |
| dihydroartemisinin (artenimol) | metabolite | 284.352 | C15H24O5 | PubChem | [107770](https://pubchem.ncbi.nlm.nih.gov/compound/107770) | Chotsiri_2017 |

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Zaloumis_2014 · CL</text><circle cx="228.7" cy="30.0" r="4" fill="#ef6c00"><title>Zaloumis_2014 · CL: 12.9 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Zaloumis_2014 · CL</text><circle cx="229.9" cy="46.0" r="4" fill="#ef6c00"><title>Zaloumis_2014 · CL: 13 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="96" viewBox="0 0 560 96" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="74" stroke="#ddd"/><text x="190.0" y="88" font-size="10" text-anchor="middle">1</text><line x1="365.0" y1="18" x2="365.0" y2="74" stroke="#ddd"/><text x="365.0" y="88" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="74" stroke="#ddd"/><text x="540.0" y="88" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Kang_2024 · V ·/kg</text><circle cx="373.6" cy="30.0" r="4" fill="#ef6c00"><title>Kang_2024 · V ·/kg: 11.2 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Zaloumis_2014 · V1</text><circle cx="364.3" cy="46.0" r="4" fill="#ef6c00"><title>Zaloumis_2014 · V1: 9.911 L</title></circle><text x="184" y="66.0" font-size="11" text-anchor="end">Zaloumis_2014 · V1</text><circle cx="364.6" cy="62.0" r="4" fill="#ef6c00"><title>Zaloumis_2014 · V1: 9.942 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. ·/kg: given per kg in the paper, shown for a 70 kg adult. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, transit3, transit4…</sub> | [Chotsiri_2017_nlmixr2lib](drugs/drug_artenimol/Artenimol_Chotsiri2017_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Chotsiri P et al., Population pharmacokinetics and electro…, British journal of clinical… (2017) | [10.1111/bcp.13372](https://doi.org/10.1111/bcp.13372) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ reference](drugs/drug_artenimol/Artenimol_Chotsiri2017_reference.md) | — | 1-compartment (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q49 — no SI value to build from</sub> | [Kang_2024_reference](drugs/drug_artenimol/Artenimol_Kang2024_reference.md) | — | parent + metabolite (no model) | 10 | Kang DW et al., Inter-Species Pharmacokinetic Modeling…, International journal of mo… (2024) | [10.3390/ijms25136998](https://doi.org/10.3390/ijms25136998) |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, transit3, transit4…</sub> | [Tarning_2012_nlmixr2lib](drugs/drug_artenimol/Artenimol_Tarning2012_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Tarning (2012) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: nonlinear topology</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: closed-form curve differs from R (Cmax 35.2%,…</sub> | [Zaloumis_2014_nlmixr2lib_artesunate](drugs/drug_artenimol/Artenimol_Zaloumis2014_nlmixr2lib_artesunate.md) | — | nonlinear / manual (no model) | 2 | Zaloumis (2014) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: nonlinear topology</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: closed-form curve differs from R (Cmax 35.2%,…</sub> | [↳ nlmixr2lib_artesunate_period1](drugs/drug_artenimol/Artenimol_Zaloumis2014_nlmixr2lib_artesunate_period1.md) | — | nonlinear / manual (no model) | 2 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Lavigne_2016_PAGE_smear_count](drugs/drug_artenimol/pd_Lavigne_2016_PAGE_smear_count.md) | smear count ← dihydroartemisinin (DHA) · disease-progression model | — | Jean Lavigne et al., Modeling and simulation of smear count…, PAGE (2016) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Patel_2014_ACoP_3_parasite_density](drugs/drug_artenimol/pd_Patel_2014_ACoP_3_parasite_density.md) | parasite density ← dihydroartemisinin · indirect response — drug inhibits the production of parasite density | — | Kashyap Patel et al., Mechanism-Based Modelling of Artemisini… (2014) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=artenimol).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | blood | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| distribution | blood | `ALB` target | DrugBank actor |
| metabolism | brain | `CYP2D6` inhibitor | DrugBank actor |
| metabolism | kidney | `UGT1A9` substrate, `UGT2B7` substrate | DrugBank actor |
| metabolism | liver | `CYP2C19` inhibitor, `CYP2D6` inhibitor, `UGT1A9` substrate, `UGT2B7` substrate | DrugBank actor |
| metabolism | small intestine | `UGT2B7` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: ACTG1 (target), ALDH7A1 (target), ALDOA (target), ANXA2 (target), ATP5F1A (target), ATP5MG (target), ATP5PO (target), CAST (target), CCT3 (target), CFL1 (target), CLIC1 (target), CSRP1 (target), CYCS (target), DDX39B (target), DDX5 (target), DPYSL2 (target), DSP (target), EEF1A1 (target), ENO1 (target), FLNA (target), FTO (target), G6PD (target), GAPDH (target), GAPDHS (target), GPI (target), HNRNPA2B1 (target), HNRNPD (target), HNRNPK (target), HP1BP3 (target), HSPA8 (target), HSPB1 (target), IQGAP1 (target), KHSRP (target), LDHA (target), LDHB (target), LGALS1 (target), MAP4 (target), MDH1 (target), MYH9 (target), NPEPPS (target), NPM1 (target), P4HB (target), PFN1 (target), PGAM1 (target), PGK1 (target), PKM (target), PPIA (target), PRDX1 (target), RPL10 (target), RPL14 (target), RPL18 (target), RPL23A (target), RPL35 (target), RPL4 (target), RPS13 (target), RPS17 (target), RPS18 (target), RPS19 (target), RPS28 (target), RPS5 (target), RPS6 (target), RPS8 (target), RPS9 (target), SF1 (target), SFPQ (target), SHMT2 (target), SNRPD2 (target), SRP14 (target), SRSF4 (target), TAGLN (target), TAGLN2 (target), TPI1 (target), TPM1 (target), TUBA1A (target), TUBB (target), TUBB4A (target), TUBB6 (target), VIM (target), ZYX (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 23:16 | 0:01 | 5/1/0 | 2/0/0 | 0/0/0 | 3,782/99 | einfracz / qwen3.8-27b | 8 | 0/4 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 263 matched, 15 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 6  ·  extracted 0  ·  needs review 5  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bergstrand_2013_PAGE | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetic-pharmacodynamic modeling of piperaquine and dihydroartemisinin, not artenimol, which is not the subject drug. |
| popPK | Ding_2024 | irrelevant | 0 | 0 | The population PK models and parameters (CL/F, V/F, Q/F, ka) are for amodiaquine/desethylamodiaquine and piperaquine; dihydroartemisinin (artenimol) is only the co-administered artemisinin component and is not modeled. |
| popPK | Hoglund_2017 | irrelevant | 1 | 0 | This is a population-PK study of piperaquine; dihydroartemisinin (artenimol) is only the co-administered partner drug and no artenimol disposition parameters are reported. |
| popPK | Lavigne_2014_PAGE | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of dihydroartemisinin (DHA), not artenimol, which is a distinct chemical entity and not a metabolite of artenimol in this context. |
| popPK | Lavigne_2016_PAGE | irrelevant | 0 | 0 | The study models the pharmacokinetics of dihydroartemisinin (DHA) and piperaquine, not artemol, and focuses on parasite clearance rather than artemol disposition. |
| popPK | Patel_2014_ACoP_3 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for dihydroartemisinin, which is a metabolite of artemisinin, not for the specific drug artemimol (artemether/artesunate derivative or similar) requested. |
| popPK | Permala_2013_PAGE | irrelevant | 0 | 0 | The paper focuses on Dihydroartemisinin (DHA) and Piperaquine, not Artimomol, and contains no Artimomol PK parameters. |
| popPK | Vanachayangkul_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of piperaquine, not artenimol, and artenimol is only mentioned as part of the dihydroartemisinin-piperaquine combination without specific PK parameters provided. |
| PGx | Vanachayangkul_2017 | not_relevant | 0 | 0 | The study reports the population pharmacokinetics and cardiac safety of piperaquine, but contains no pharmacogenomic data regarding gene variants or their effect on PK/PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bartenimol%5D&amp;body=Drug%3A%20artenimol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_artenimol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 06:35 UTC</sub>
