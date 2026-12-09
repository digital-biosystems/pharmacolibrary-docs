<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;fingolimod&quot;}]"></div>

# fingolimod

- **generic name:** fingolimod
- **ATC codes:** `L04AA27`, `L04AE01`
- **DrugBank:** [DB08868](https://go.drugbank.com/drugs/DB08868) · **PubChem:** [CID 107970](https://pubchem.ncbi.nlm.nih.gov/compound/107970)
- **molar mass:** 307.4708 g/mol (C19H33NO2) — DrugBank
- **groups:** approved, investigational

## About

Fingolimod is an immunomodulating medication and sphingosine-1-phosphate receptor modulator used to treat multiple sclerosis. It is given orally in capsule or tablet form. It is authorized in the European Union for multiple sclerosis.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q425137](https://www.wikidata.org/wiki/Q425137), [Wikipedia](https://en.wikipedia.org/wiki/Fingolimod?oldid=1380502194) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| fingolimod | parent | 307.471 | C19H33NO2 | DrugBank | [107970](https://pubchem.ncbi.nlm.nih.gov/compound/107970) | Lee_2013, Tsiros_2025_PAGE_2 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [Lee_2013_nlmixr2lib_arr](drugs/drug_fingolimod/Fingolimod_Lee2013_nlmixr2lib_arr.md) | — | nonlinear / manual (no model) | 0 | Lee JY et al., Use of a biomarker in exposure-response…, CPT: pharmacometrics & syst… (2013) | [10.1038/psp.2013.44](https://doi.org/10.1038/psp.2013.44) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_lymphocytes](drugs/drug_fingolimod/Fingolimod_Lee2013_nlmixr2lib_lymphocytes.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="mouse" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Tsiros_2025_PAGE_2_reference](drugs/drug_fingolimod/Fingolimod_Tsiros2025_reference.md) | — | 1-compartment (no model) | 0 | Periklis Tsiros et al., Semi-Mechanistic Pharmacokinetic Model…, PAGE (2025) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Snelder_2013_PAGE_TPR](drugs/drug_fingolimod/pd_Snelder_2013_PAGE_TPR.md) | Total Peripheral Resistance ← fingolimod · indirect response — drug inhibits the loss of Total Peripheral Resistance | — | N. Snelder et al., Mechanism-based PKPD modeling of cardio…, PAGE (2013) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Singh_2026_PAGE_ALC](drugs/drug_fingolimod/pd_Singh_2026_PAGE_ALC.md) | absolute lymphocyte counts ← fingolimod · direct Emax (saturable) effect | — | Tarini Singh et al., USING PKPD MODELLING AND EXTERNAL EVIDE…, PAGE (2026) | — |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Lee_2013_peripheral_lymphocyte_counts_at_SS](drugs/drug_fingolimod/pd_Lee_2013_peripheral_lymphocyte_counts_at_SS.md) | peripheral lymphocyte counts at SS ← fingolimod phosphate · direct sigmoid Emax (Hill) effect | — | Lee JY et al., Use of a biomarker in exposure-response…, CPT: pharmacometrics & syst… (2013) | [10.1038/psp.2013.44](https://doi.org/10.1038/psp.2013.44) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=fingolimod).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor, `ABCC1` inducer/inhibitor | DrugBank actor |
| distribution | lung | `ABCC1` inducer/inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor | DrugBank actor |
| metabolism | kidney | `CYP4F2` inducer/substrate | DrugBank actor |
| metabolism | liver | `CYP2E1` substrate, `CYP4F2` inducer/substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inhibitor | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: DRD3 (target), HDAC1 (inhibitor), S1PR1 (modulator), S1PR3 (modulator), S1PR4 (modulator), S1PR5 (modulator), SLC1A2 (inducer), SLC1A3 (inducer), SPHK1 (inhibitor), SPHK1 (substrate).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 03:27 | 0:03 | 2/1/0 | 2/1/0 | 0/0/0 | 3,846/292 | einfracz / qwen3.8-27b | 5 | 0/5 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 15 matched, 15 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 3  ·  extracted 0  ·  needs review 2  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bakker_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of TRV045, not fingolimod, which is only mentioned as a comparator/context for S1P modulation. |
| popPK | David_2012 | irrelevant | 2 | 1 | The paper is a narrative review summarizing general PK properties (bioavailability, half-life) but does not report specific quantitative population PK parameter estimates (CL, V, Q) required for extraction. |
| popPK | Gordon_2010_PAGE | irrelevant | 0 | 0 | The paper focuses on an exposure-response model for clinical endpoints (relapse/remission rates) rather than reporting quantitative pharmacokinetic disposition parameters (CL, V, ka) for fingolimod. |
| popPK | Hersh_2024 | irrelevant | 0 | 0 | The study focuses on brain atrophy outcomes in multiple sclerosis using MRI and does not report pharmacokinetic parameters for fingolimod. |
| popPK | Jin_2014 | irrelevant | 0 | 0 | The paper studies the S1P1 agonist Syl948, using fingolimod only as a comparative reference agent without reporting fingolimod PK parameters. |
| popPK | Lee_2013 | irrelevant | 3 | 1 | This is a pharmacodynamic exposure-response analysis using fingolimod phosphate concentrations to predict clinical endpoints (relapse rate) and biomarker response (lymphocyte counts), but it does not report quantitative pharmacokinetic disposition parameters (CL, V, ka, etc.) for fingolimod. |
| popPK | Maceski_2025 | irrelevant | 0 | 0 | The paper investigates serum biomarkers (GFAP and NfL) as predictors of disease progression in MS patients treated with fingolimod, but does not report any pharmacokinetic parameters (CL, V, ka, etc.) for fingolimod. |
| popPK | OSullivan_2015 | irrelevant | 0 | 0 | The study focuses on the mechanism of action and protective effects of fingolimod against psychosine-induced injury in cells and tissues, not on pharmacokinetic disposition parameters. |
| popPK | Papakyriakopoulou_2024 | relevant | 9 | 3 | The study reports quantitative non-compartmental PK parameters (Cmax, bioavailability) for fingolimod in mice, but compartmental parameters like CL, V, and ka are not explicitly listed in the text. |
| popPK | Pitzalis_2021 | irrelevant | 0 | 0 | The study investigates the effect of fingolimod on the humoral immune response to a vaccine, not pharmacokinetic parameters. |
| popPK | Rauma_2020 | irrelevant | 0 | 0 | The study reports lipid profile changes (pharmacodynamics/adverse effects) rather than pharmacokinetic parameters like clearance or volume for fingolimod. |
| popPK | Rüger_2014 | irrelevant | 0 | 0 | The paper investigates the immunomodulatory effects and signaling pathways of fingolimod in immune cells (in vitro/mechanistic), not its pharmacokinetic disposition parameters (CL, V, ka, etc.). |
| popPK | Singh_2026_PAGE | relevant | 9 | 0 | The paper describes a population PK model for fingolimod with specific covariates (CL, V, Q), but no numeric parameter values are provided in the abstract or text. |
| popPK | Snelder_2013_PAGE | irrelevant | 2 | 0 | The paper focuses on a mechanism-based pharmacodynamic (PD) model for cardiovascular effects in rats and mentions PK data only as input information without reporting quantitative PK parameter values (CL, V, ka). |
| popPK | Taylor_2012 | irrelevant | 5 | 0 | The paper describes a PK-PD modeling approach in rats for S1P(1) agonists but provides no quantitative fingolimod PK parameter values in the evidence. |
| popPK | Thapar_2018_PAGE | relevant | 10 | 4 | This is a population PK study of fingolimod (FTY720-P) in humans, but the specific numeric parameter estimates (CL, V) are not explicitly listed, only derived concentration impacts and covariate effects. |
| popPK | Valentine_2010 | irrelevant | 0 | 0 | The study focuses on the pharmacological characterization and mechanism of action of FTY720 analogues, reporting receptor binding affinities (EC50, Ki) rather than population pharmacokinetic parameters for fingolimod. |
| popPK | Wu_2012 | relevant | 9 | 0 | The paper describes a population PK model for fingolimod phosphate, but no specific numeric parameter values (CL, V, etc.) are present in the provided evidence. |
| popPK | You_2021 | irrelevant | 0 | 0 | The paper is a neuro-ophthalmology study analyzing retinal nerve fiber layer loss in MS patients treated with various drugs, including fingolimod, but contains no pharmacokinetic data or models. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfingolimod%5D&amp;body=Drug%3A%20fingolimod%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_fingolimod%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 02:22 UTC</sub>
