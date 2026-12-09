<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B02B&quot;,&quot;href&quot;:&quot;atc/B02B.md&quot;},{&quot;label&quot;:&quot;romiplostim&quot;}]"></div>

# romiplostim

- **generic name:** romiplostim
- **ATC codes:** `B02BX04`
- **DrugBank:** [DB05332](https://go.drugbank.com/drugs/DB05332) · **PubChem:** none
- **groups:** approved, investigational

## About

Romiplostim is a fusion protein analog of thrombopoietin used to treat thrombocytopenia and myelodysplastic syndrome. It is given by subcutaneous injection. The drug is authorised in the European Union for idiopathic thrombocytopenic purpura.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q1235195](https://www.wikidata.org/wiki/Q1235195), [Wikipedia](https://en.wikipedia.org/wiki/Romiplostim?oldid=1276656801) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states precursor1, precursor2, precursor3, pr…</sub> | [Petrov_2025_nlmixr2lib](drugs/drug_romiplostim/Romiplostim_Petrov2025_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Petrov A et al., Optimization of Romiplostim Biosimilar…, Clinical pharmacology in dr… (2025) | [10.1002/cpdd.1494](https://doi.org/10.1002/cpdd.1494) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states precursor1, precursor2, precursor3, pr…</sub> | [Wang_2010_nlmixr2lib](drugs/drug_romiplostim/Romiplostim_Wang2010_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Wang YM et al., Pharmacodynamics-mediated drug disposit…, The AAPS journal (2010) | [10.1208/s12248-010-9234-9](https://doi.org/10.1208/s12248-010-9234-9) |
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">rat</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Fan_2023_reference](drugs/drug_romiplostim/Romiplostim_Fan2023_reference.md) | — | 1-compartment (no model) | 2 | Fan X et al., Novel Combination of Erythropoietin and…, ACS pharmacology & translat… (2023) | [10.1021/acsptsci.3c00194](https://doi.org/10.1021/acsptsci.3c00194) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">rat</span> | [Fan_2023_Hgb](drugs/drug_romiplostim/pd_Fan_2023_Hgb.md) | hemoglobin ← romiplostim · indirect response — drug stimulates the production of hemoglobin | — | Fan X et al., Novel Combination of Erythropoietin and…, ACS pharmacology & translat… (2023) | [10.1021/acsptsci.3c00194](https://doi.org/10.1021/acsptsci.3c00194) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">rat</span> | [Fan_2023_PLT](drugs/drug_romiplostim/pd_Fan_2023_PLT.md) | platelet ← romiplostim · indirect response — drug stimulates the production of platelet | — | Fan X et al., Novel Combination of Erythropoietin and…, ACS pharmacology & translat… (2023) | [10.1021/acsptsci.3c00194](https://doi.org/10.1021/acsptsci.3c00194) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">rat</span> | [Fan_2023_RBC](drugs/drug_romiplostim/pd_Fan_2023_RBC.md) | red blood cells ← romiplostim · indirect response — drug stimulates the production of red blood cells | — | Fan X et al., Novel Combination of Erythropoietin and…, ACS pharmacology & translat… (2023) | [10.1021/acsptsci.3c00194](https://doi.org/10.1021/acsptsci.3c00194) |
| <span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">human + animal</span> | [Fan_2023_2_PLT](drugs/drug_romiplostim/pd_Fan_2023_2_PLT.md) | platelets ← romiplostim · indirect response — drug stimulates the production of platelets | — | Fan X et al., Scaling Pharmacodynamics from Rats to H…, Pharmaceutics (2023) | [10.3390/pharmaceutics15020344](https://doi.org/10.3390/pharmaceutics15020344) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 1.00).">human + animal</span> | [Krzyzanski_2013_PLT](drugs/drug_romiplostim/pd_Krzyzanski_2013_PLT.md) | platelet count ← romiplostim · disease-progression model | — | Krzyzanski W et al., Pharmacokinetic and pharmacodynamic mod…, Pharmaceutical research (2013) | [10.1007/s11095-012-0894-2](https://doi.org/10.1007/s11095-012-0894-2) |
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Perez-Ruixo_2012_PLT](drugs/drug_romiplostim/pd_Perez_Ruixo_2012_PLT.md) | platelet counts ← romiplostim · delayed effect through transit (transduction) compartments | — | Perez-Ruixo JJ et al., Romiplostim dose response in patients w…, Journal of clinical pharmac… (2012) | [10.1177/0091270011420843](https://doi.org/10.1177/0091270011420843) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Perez_2013_Circ](drugs/drug_romiplostim/pd_Perez_2013_Circ.md) | platelet count ← romiplostim · indirect response — drug stimulates the production of platelet count | — | Perez Ruixo JJ et al., Romiplostim dose-response in patients w…, British journal of clinical… (2013) | [10.1111/bcp.12041](https://doi.org/10.1111/bcp.12041) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Fan_2023_PAGE_PLT](drugs/drug_romiplostim/pd_Fan_2023_PAGE_PLT.md) | platelet count ← romiplostim · indirect response — drug stimulates the production of platelet count | — | Xiaoqing Fan et al., Pharmacokinetic and pharmacodynamic mod…, PAGE (2023) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Fan_2023_PAGE_megakaryopoiesis](drugs/drug_romiplostim/pd_Fan_2023_PAGE_megakaryopoiesis.md) | megakaryopoiesis ← romiplostim · indirect response — drug stimulates the production of megakaryopoiesis | — | Xiaoqing Fan et al., Pharmacokinetic and pharmacodynamic mod…, PAGE (2023) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Wang_2010_PLT](drugs/drug_romiplostim/pd_Wang_2010_PLT.md) | platelet count ← romiplostim · indirect response — drug stimulates the production of platelet count | — | Wang YM et al., Pharmacodynamics-mediated drug disposit…, The AAPS journal (2010) | [10.1208/s12248-010-9234-9](https://doi.org/10.1208/s12248-010-9234-9) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=romiplostim).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: AHR (modulator), FGFR1 (inhibitor), FLT1 (inhibitor), KDR (inhibitor), KIT (inhibitor), MPL (target), PDGFRA (inhibitor), PDGFRB (inhibitor), RET (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 09:29 | 0:20 | 2/1/0 | 10/0/0 | 0/0/0 | 8,273/3,636 | einfracz / qwen3.8-27b | 10 | 1/10 | 10/0 | 0 |

## Coverage

- **PubMed hits:** 58 matched, 48 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 3  ·  extracted 0  ·  needs review 2  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Fan_2022.pdf` | Fan X et al., Fate Determination Role of Erythropoiet…, The Journal of pharmacology… (2022) | pd | 5 | [10.1124/jpet.122.001130](https://doi.org/10.1124/jpet.122.001130) | [35489782](https://www.ncbi.nlm.nih.gov/pubmed/35489782) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Perez-Ruixo_2012.pdf` | Perez-Ruixo JJ et al., Romiplostim dose response in patients w…, Journal of clinical pharmac… (2012) | pd | 4 | [10.1177/0091270011420843](https://doi.org/10.1177/0091270011420843) | [22167563](https://www.ncbi.nlm.nih.gov/pubmed/22167563) | metadata signals extractable PD data (pharmacodynamicmodel) |

<sub>queue written 2026-12-07 09:28 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PD | Abdela_2019 | not_relevant | 1 | 0 | The paper is a review focused on avatrombopag in chronic liver disease and only provides qualitative background on romiplostim without reporting any numeric PD parameters or exposure-response data. |
| PGx | Aldapt_2026 | not_relevant | 0 | 0 | The paper is a case report on AML treatment and does not investigate the impact of genetic variants on the pharmacokinetics or pharmacodynamics of romiplostim. |
| PD | Arefeva_2023 | not_relevant | 3 | 2 | The paper describes preclinical PK/PD studies (platelet counts in rats/monkeys) but the provided text is an abstract/summary that lacks specific numeric PD parameters (e.g., EC50, Emax) or detailed concentration-effect curves. |
| PD | Bussel_2021 | not_relevant | 2 | 0 | The paper is a qualitative review of the mechanism of action and clinical applicability of romiplostim, lacking any specific numeric PD parameters, exposure-response curves, or PK/PD modeling data. |
| PGx | Dai_2025 | not_relevant | 0 | 0 | The paper reports a pharmacogenomic effect (CYP3A5 genotype) on the pharmacokinetics of cisplatin, not romiplostim. |
| popPK | Dua_2015 | irrelevant | 0 | 0 | The paper is a general tutorial on Target-Mediated Drug Disposition (TMDD) models and does not report specific pharmacokinetic parameters for romiplostim. |
| PD | Dua_2015 | not_relevant | 1 | 0 | The paper is a theoretical tutorial on TMDD models and does not report specific numeric PD parameters or exposure-response data for romiplostim. |
| popPK | Fan_2023_PAGE | irrelevant | 1 | 0 | The paper reports PK parameters for erythropoietin but only provides pharmacodynamic (PD) parameters for romiplostim (SC50, Smax), with no quantitative PK disposition values (CL, V, t1/2) present in the evidence. |
| PD | González-Porras_2019 | not_relevant | 1 | 0 | The paper is a clinical review discussing switching strategies between TPO-RAs and mentions distinct pharmacodynamic properties qualitatively, but it does not report any numeric PD parameters, concentration-effect curves, or dose-response models for romiplostim. |
| PGx | Hernández-Sánchez_2020 | not_relevant | 0 | 0 | The paper analyzes transcriptomic changes in patients treated with eltrombopag, not romiplostim, and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Krzyzanski_2013 | relevant | 9 | 2 | The paper reports a population PK/PD model for romiplostim in animals, but the specific numeric values for clearance, volume, or half-life are not present in the provided evidence, only potency parameters (RO, KD). |
| popPK | Makarenko_2024 | relevant | 10 | 2 | The study reports a population PK model for romiplostim, but the specific numeric parameter values are not present in the provided abstract text. |
| PD | Moulis_2014 | not_relevant | 0 | 0 | The paper is a pharmacovigilance disproportionality analysis comparing adverse drug reaction patterns, not a pharmacodynamic or exposure-response study. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | The paper is a review of radiomitigators for radiation injury and does not contain any pharmacokinetic data for romiplostim. |
| PD | Obrador_2026 | not_relevant | 0 | 0 | The paper is a review of radiomitigators for radiation injury and does not mention romiplostim or report any pharmacodynamic parameters. |
| popPK | Perez_2013 | irrelevant | 2 | 0 | The study reports a pharmacodynamic (PD) model for platelet counts and dose-response, not a pharmacokinetic (PK) model with quantitative disposition parameters (CL, V, t1/2) for romiplostim. |
| popPK | Petrov_2025 | irrelevant | 2 | 0 | The paper describes an in silico trial optimization for a biosimilar efficacy study and does not report original quantitative PK parameter values (CL, V, etc.) for romiplostim in the provided evidence. |
| PD | Sheng_2022 | not_relevant | 3 | 2 | The study reports qualitative dose-response trends (platelet count peaks at specific days for 1.0 and 2.0 ug/kg) but lacks numeric PD parameters (Emax, EC50) or a formal PK/PD model fit, as drug concentrations were below the quantification limit. |
| PD | Tiu_2008 | not_relevant | 2 | 1 | The text is a review article abstract that qualitatively discusses the pharmacodynamics of romiplostim but does not provide specific numeric PD parameters or extractable concentration-effect data. |
| popPK | Wang_2010 | relevant | 9 | 2 | The study reports a mechanistic PK-PD model for romiplostim in humans, but the specific quantitative disposition parameters (CL, V, Q) are not explicitly listed in the provided text, only receptor and PD parameters. |
| PD | Wong_2020 | not_relevant | 3 | 1 | The abstract describes a preclinical study with qualitative improvements in hematological parameters but does not report specific numeric PD parameters (e.g., Emax, EC50) or a formal concentration-effect model in the provided text. |
| PD | Wu_2014 | not_relevant | 1 | 0 | The text is a review of peptide-Fc fusion proteins that qualitatively mentions PK/PD modeling for romiplostim but does not provide specific numeric PD parameters or extractable exposure-response data. |
| popPK | Yan_2012 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of epoetin alfa and its biosimilar HX575, not romiplostim. |
| PD | Yan_2012 | not_relevant | 0 | 0 | The paper describes a PK/PD model for epoetin alfa and its biosimilar HX575, not romiplostim. |
| PD | Yang_2016 | not_relevant | 2 | 0 | The text provides a qualitative description of the mechanism and variability but does not report any numeric PD parameters, dose-response curves, or specific exposure-response data. |
| PD | Yassin_2023 | not_relevant | 3 | 2 | The paper is a narrative review that qualitatively describes dose-dependent platelet increases and mentions a biologically active dose threshold, but it does not provide a formal PK/PD model, Emax/EC50 parameters, or a quantitative concentration-effect curve for romiplostim. |
| popPK | unknown_2011 | irrelevant | 0 | 0 | no_text gate: only 104 chars of text extracted (&lt; 400) |
| PD | unknown_2011 | not_relevant | 0 | 0 | The provided text is a title of a conference abstract collection and contains no specific data, models, or parameters for romiplostim. |
| popPK | unknown_2015 | irrelevant | 0 | 0 | no_text gate: only 106 chars of text extracted (&lt; 400) |
| PD | unknown_2015 | not_relevant | 0 | 0 | The provided text is only a header for a conference abstract collection and contains no specific data, models, or parameters for romiplostim. |
| popPK | unknown_2016 | irrelevant | 0 | 0 | no_text gate: only 115 chars of text extracted (&lt; 400) |
| PD | unknown_2016 | not_relevant | 0 | 0 | The provided text contains abstracts for G-CSF, clofarabine/mitoxantrone, DFMO, gemcitabine/nab-paclitaxel, and other topics, but does not mention romiplostim or report any pharmacodynamic parameters for it. |
| popPK | unknown_2018 | irrelevant | 0 | 0 | no_text gate: only 125 chars of text extracted (&lt; 400) |
| PD | unknown_2018 | not_relevant | 0 | 0 | The provided text is only a conference citation header and contains no data, analysis, or mention of pharmacodynamics or exposure-response relationships for romiplostim. |
| popPK | unknown_2019 | irrelevant | 0 | 0 | no_text gate: only 113 chars of text extracted (&lt; 400) |
| PD | unknown_2019 | not_relevant | 0 | 0 | The provided text is only a header for a conference poster session and contains no scientific content, data, or PD parameters. |
| popPK | unknown_2023 | irrelevant | 0 | 0 | no_text gate: only 65 chars of text extracted (&lt; 400) |
| PD | unknown_2023 | not_relevant | 0 | 0 | The provided text is only a conference title and contains no data, analysis, or mention of romiplostim pharmacodynamics. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bromiplostim%5D&amp;body=Drug%3A%20romiplostim%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_romiplostim%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-05 19:24 UTC</sub>
