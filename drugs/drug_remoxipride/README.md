<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05A&quot;,&quot;href&quot;:&quot;atc/N05A.md&quot;},{&quot;label&quot;:&quot;remoxipride&quot;}]"></div>

# remoxipride

- **generic name:** remoxipride
- **ATC codes:** `N05AL04`
- **DrugBank:** [DB00409](https://go.drugbank.com/drugs/DB00409) · **PubChem:** [CID 54477](https://pubchem.ncbi.nlm.nih.gov/compound/54477)
- **molar mass:** 371.269 g/mol (C16H23BrN2O3) — DrugBank
- **groups:** approved, withdrawn

## About

Remoxipride is a benzamide antipsychotic that was previously used to treat schizophrenia and acute mania. The medication was administered orally. It was withdrawn due to toxicity concerns including the risk of aplastic anemia.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q1169059](https://www.wikidata.org/wiki/Q1169059), [Wikipedia](https://en.wikipedia.org/wiki/Remoxipride?oldid=1371988915) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| remoxipride | parent | 371.269 | C16H23BrN2O3 | DrugBank | [54477](https://pubchem.ncbi.nlm.nih.gov/compound/54477) | Stevens_2012, Widerlöv_1989, Yamamoto_2017, Yamamoto_2017b_remoxipride_rat |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 0.30).">rat</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot_brain, brain_csf, lactotroph, pr…</sub> | [Stevens_2012_nlmixr2lib](drugs/drug_remoxipride/Remoxipride_Stevens2012_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Stevens J et al., Mechanism-based PK-PD model for the pro…, Journal of pharmacokinetics… (2012) | [10.1007/s10928-012-9262-4](https://doi.org/10.1007/s10928-012-9262-4) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub><br><sub>blocking: C6_cl_magnitude failed (ratio None)</sub> | [Widerlöv_1989_reference](drugs/drug_remoxipride/Remoxipride_Widerlv1989_reference.md) | — | 1-compartment (no model) | 3 | Widerlöv E et al., Effect of urinary pH on the plasma and…, European journal of clinica… (1989) | [10.1007/BF00558500](https://doi.org/10.1007/BF00558500) |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states brain_vascular, brain_ecf, brain_icf,…</sub> | [Yamamoto_2017_nlmixr2lib_rat_pbpk](drugs/drug_remoxipride/Remoxipride_Yamamoto2017_nlmixr2lib_rat_pbpk.md) | — | nonlinear / manual (no model) | 0 | Yamamoto (2017) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states brain_ecf, brain_csf_lv, brain_csf_tfv…</sub> | [Yamamoto_2017b_remoxipride_rat_nlmixr2lib_yamamoto_2017b_rat](drugs/drug_remoxipride/Remoxipride_Yamamoto2017_nlmixr2lib_yamamoto_2017b_rat.md) | — | nonlinear / manual (no model) | 0 | Yamamoto_2017b_remoxipride_rat | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Ma_2010_PRL](drugs/drug_remoxipride/pd_Ma_2010_PRL.md) | prolactin ← remoxipride · inhibition effect | — | Ma G et al., Comparison of the agonist-antagonist in…, British journal of clinical… (2010) | [10.1111/j.1365-2125.2010.03758.x](https://doi.org/10.1111/j.1365-2125.2010.03758.x) |
| <span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Taneja_2016_2_Prl](drugs/drug_remoxipride/pd_Taneja_2016_2_Prl.md) | plasma prolactin biomarker turnover ← remoxipride | — | Taneja A et al., Summary data of potency and parameter i…, Data in brief (2016) | [10.1016/j.dib.2016.07.060](https://doi.org/10.1016/j.dib.2016.07.060) |
| <span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Taneja_2016_2_Prl_2](drugs/drug_remoxipride/pd_Taneja_2016_2_Prl_2.md) | plasma prolactin biomarker turnover ← remoxipride | — | Taneja A et al., Summary data of potency and parameter i…, Data in brief (2016) | [10.1016/j.dib.2016.07.060](https://doi.org/10.1016/j.dib.2016.07.060) |
| <span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [van_2017_2_ACTH](drugs/drug_remoxipride/pd_van_2017_2_ACTH.md) | plasma adrenocorticotrophic hormone ← remoxipride · stimulation effect | — | van den Brink WJ et al., Revealing the Neuroendocrine Response A…, The AAPS journal (2017) | [10.1208/s12248-016-0002-3](https://doi.org/10.1208/s12248-016-0002-3) |
| <span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [van_2017_2_PRL](drugs/drug_remoxipride/pd_van_2017_2_PRL.md) | plasma prolactin ← remoxipride · stimulation effect | — | van den Brink WJ et al., Revealing the Neuroendocrine Response A…, The AAPS journal (2017) | [10.1208/s12248-016-0002-3](https://doi.org/10.1208/s12248-016-0002-3) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=remoxipride).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| distribution | blood | `ORM1` binder | DrugBank actor |
| metabolism | brain | `CYP2D6` substrate | DrugBank actor |
| metabolism | liver | `CYP1A2` inhibitor, `CYP2D6` substrate, `CYP3A4` inhibitor | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inhibitor | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: DRD2 (target), DRD3 (target), DRD4 (target), HTR2A (other/unknown), SIGMAR1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 05:47 | 0:01 | 4/0/0 | 5/0/0 | 0/0/0 | 2,476/30 | einfracz / qwen3.8-27b | 2 | 1/1 | 2/0 | 1 |

## Coverage

- **PubMed hits:** 11 matched, 11 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 4  ·  extracted 0  ·  needs review 4  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ma_2010 | irrelevant | 1 | 0 | The study models the pharmacodynamic effect on prolactin (tolerance) rather than reporting pharmacokinetic parameters (CL, V, etc.) for remoxipride. |
| PGx | Ma_2010 | not_relevant | 0 | 0 | The paper models prolactin response kinetics (pool vs AAI model) in healthy subjects without investigating any genetic variants or pharmacogenomic factors. |
| popPK | Movin-Osswald_1995 | relevant | 8 | 0 | The paper describes a PK-PD model for remoxipride, but the extracted evidence contains only a qualitative abstract without any specific numeric PK parameter values (e.g., CL, V, t1/2). |
| PGx | Movin-Osswald_1995 | not_relevant | 0 | 0 | The paper describes a PK/PD model for remoxipride and prolactin but does not report any analysis of gene variants or genotypes affecting these parameters. |
| popPK | Petersson_2010_PAGE | irrelevant | 2 | 0 | The paper is a pharmacodynamic (PD) modeling study of prolactin levels using in vitro Ki values and PK drivers, not a study reporting quantitative pharmacokinetic parameters (CL, V, Q, ka) for remoxipride; remoxipride is used only as a data set for PD model validation. |
| popPK | Petersson_2012_PAGE | irrelevant | 2 | 0 | Remoxipride is a co-administered D2 antagonist used in a rat prolactin pharmacodynamics study, with no quantitative PK parameters reported in the evidence. |
| popPK | Rinken_1999 | irrelevant | 0 | 0 | This is an in vitro pharmacological study measuring dopamine receptor binding affinities, not a pharmacokinetic study reporting disposition parameters for remoxipride. |
| PGx | Rinken_1999 | not_relevant | 0 | 0 | The paper reports a binding affinity of remoxipride in an in vitro assay but does not investigate any gene variants, genotypes, or pharmacogenomic effects on its pharmacokinetics or pharmacodynamics. |
| popPK | Stevens_2011 | relevant | 10 | 3 | The study reports a compartmental pharmacokinetic model for remoxipride in rats, but specific numeric parameter values (CL, V, ka) are not present in the provided abstract text. |
| PGx | Stevens_2011 | not_relevant | 0 | 0 | The paper reports pharmacokinetic modeling of remoxipride in rats involving intranasal vs. intravenous administration, but does not investigate gene variants or genotypes. |
| popPK | Stevens_2011_PAGE | relevant | 9 | 0 | The study describes a mechanistic PK-PD model for remoxipride in rats and humans, but specific numeric parameter values (CL, V, etc.) are not reported in the provided text. |
| popPK | Stevens_2012 | relevant | 7 | 1 | The paper describes a mechanism-based PK-PD model for remoxipride in rats and humans, but the specific quantitative PK parameter values are not listed in the provided text evidence. |
| PGx | Stevens_2012 | not_relevant | 0 | 0 | The paper reports a mechanistic PK-PD model for remoxipride in rats and extrapolations to humans, but contains no data on pharmacogenomic effects of genetic variants. |
| popPK | Taneja_2016 | irrelevant | 1 | 0 | The study focuses on pharmacodynamics (prolactin release and receptor occupancy) rather than reporting quantitative disposition parameters (CL, V, etc.) for remoxipride. |
| PGx | Taneja_2016 | not_relevant | 0 | 0 | The study compares pharmacokinetic-pharmacodynamic models in rats and does not investigate gene variants or pharmacogenomic effects. |
| PGx | Widerlöv_1989 | not_relevant | 0 | 0 | The study investigates the effect of urinary pH (induced by ammonium chloride/sodium hydrogen carbonate) on PK parameters, not the effect of a genetic variant, genotype, or phenotype. |
| popPK | Yamamoto_2016_PAGE | relevant | 9 | 2 | The study presents a quantitative PK model for remoxipride in rats, but specific numeric parameter values (like CL or V) are not listed in the abstract, only model descriptions and general precision metrics. |
| popPK | Zhang_2024_PAGE_2 | irrelevant | 2 | 0 | The paper focuses on a mechanistic PBPK model of brain metabolism and Kp,uu,BBB, reporting only qualitative model performance metrics (RAdurg, AFE) rather than standard population PK disposition parameters (CL, V, Q, ka). |
| popPK | van_2017 | irrelevant | 1 | 0 | The study focuses on pharmacodynamic metabolomics biomarkers and PKPD models for metabolites rather than quantitative pharmacokinetic disposition parameters (CL, V, ka) for remoxipride itself. |
| PGx | van_2017 | not_relevant | 0 | 0 | The paper analyzes PKPD in rats using metabolomics but does not investigate the influence of genetic variants, genotypes, or pharmacogenomic phenotypes on these parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bremoxipride%5D&amp;body=Drug%3A%20remoxipride%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_remoxipride%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-24 03:54 UTC</sub>
