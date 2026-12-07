<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;R03D&quot;,&quot;href&quot;:&quot;atc/R03D.md&quot;},{&quot;label&quot;:&quot;theophylline&quot;}]"></div>

# theophylline

- **generic name:** theophylline
- **ATC codes:** `R03DA04`, `R03DB04`
- **DrugBank:** [DB00277](https://go.drugbank.com/drugs/DB00277) · **PubChem:** [CID 2153](https://pubchem.ncbi.nlm.nih.gov/compound/2153)
- **molar mass:** 180.164 g/mol (C7H8N4O2) — DrugBank
- **groups:** approved, investigational

## About

Theophylline is a methylxanthine bronchodilator used to treat asthma and chronic obstructive pulmonary disease. It is typically taken orally, where absorption is good, but may also be given intravenously. Blood levels are measured routinely to guide dosage. It is approved for medical use.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q407308](https://www.wikidata.org/wiki/Q407308), [Wikipedia](https://en.wikipedia.org/wiki/Theophylline?oldid=1379718468) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the Pharmacolibrary list of drugs whose blood levels are measured; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| theophylline | parent | 180.164 | C7H8N4O2 | DrugBank | [2153](https://pubchem.ncbi.nlm.nih.gov/compound/2153) | Berrah_2026_PAGE, Frymoyer_2020, Kim_2013 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>blocking: model_quarantined: peripheral parameter(s) of a multi-compartment model left to…</sub> | [Frymoyer_2020_reference](drugs/drug_theophylline/Theophylline_Frymoyer2020_reference.md) | held back | 2-compartment, IV | 3 (+1 cov.) | Frymoyer A et al., Theophylline dosing and pharmacokinetic…, Pediatric research (2020) | [10.1038/s41390-020-01140-8](https://doi.org/10.1038/s41390-020-01140-8) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Berrah_2026_PAGE_reference](drugs/drug_theophylline/Theophylline_Berrah2026_reference.md) | — | 1-compartment (no model) | 3 | Racym Berrah et al., TOWARD AUTONOMOUS PHARMACOMETRICS: A MU…, PAGE (2026) | — |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Kim_2013_reference](drugs/drug_theophylline/Theophylline_Kim2013_reference.md) | — | 1-compartment (no model) | 0 | Kim SE et al., Population pharmacokinetics of theophyl…, Therapeutic drug monitoring (2013) | [10.1097/FTD.0b013e3182866695](https://doi.org/10.1097/FTD.0b013e3182866695) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Sugimoto_2001_GABA_induced_currents](drugs/drug_theophylline/pd_Sugimoto_2001_GABA_induced_currents.md) | GABA-induced currents biomarker turnover ← theophylline | — | Sugimoto T et al., Inhibitory effect of theophylline on re…, Neuroreport (2001) | [10.1097/00001756-200103050-00013](https://doi.org/10.1097/00001756-200103050-00013) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 03:25 | 0:01 | 1/2/0 | 1/0/0 | 0/0/0 | 4,519/113 | einfracz / qwen3.8-27b | 6 | 5/1 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 331 matched, 20 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 3  ·  extracted 0  ·  needs review 1  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alimpertis_2025_PAGE | irrelevant | 2 | 0 | The paper describes a software tool and mentions theophylline only as one of several drugs used for validation, without reporting specific quantitative PK parameter values for it in the provided text. |
| popPK | Brochot_2026_PAGE | relevant | 10 | 2 | The paper reports a PBPK model for theophylline with specific parameters (Vss, ka, Vmax) but does not provide the specific numeric posterior values in the text, only describing trends and prior setups. |
| popPK | Chamorro_2022 | irrelevant | 0 | 0 | The paper describes the synthesis and antioxidant/neuroprotective properties of nitrone compounds where theophylline is used as a chemical precursor (nucleobase) in an in vitro assay, containing no pharmacokinetic parameters for theophylline itself. |
| popPK | Danhof_1993 | irrelevant | 0 | 0 | The paper is a methodological review on PK-PD modelling in rats using various drug classes, where theophylline (specifically cyclopentyl-theophylline) is only mentioned as an example of a competitive antagonist for adenosine receptors, not as the subject of a PK parameter study. |
| popPK | Dekhuijzen_2002 | irrelevant | 0 | 0 | The paper reports the pharmacokinetics of zafirlukast, not theophylline, which is only mentioned as a co-administered agent. |
| popPK | Emami_2020 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of curcumin's relaxant effects on smooth muscle, using theophylline only as a positive control, and does not report pharmacokinetic parameters. |
| popPK | Ferrara_2026_PAGE | irrelevant | 2 | 0 | This is a methods paper on LLM-guided model discovery; while it uses theophylline data as a real-world benchmark, it does not report specific numeric PK parameters (CL, V, ka) for theophylline in the evidence provided. |
| popPK | Huang_2026_PAGE_2 | irrelevant | 0 | 0 | The paper describes a software tool (nlmixr2auto) and uses theophylline (theo_sd) only as a generic example dataset to demonstrate the software's functionality, rather than reporting original quantitative PK parameters or a specific study on theophylline disposition. |
| popPK | Huth_2026_PAGE | irrelevant | 3 | 1 | This is a methodological study introducing a software framework (NoLimits.jl) that uses theophylline data only as a benchmark to demonstrate model fitting capability, rather than reporting new quantitative disposition parameters. |
| popPK | Jackson_1996 | irrelevant | 0 | 0 | The paper studies the vasodilatory properties of maxadilan in rabbit arteries, using theophylline only as a non-specific phosphodiesterase inhibitor control, not as the subject of pharmacokinetic analysis. |
| popPK | Janssen_2026_PAGE | irrelevant | 0 | 0 | The study focuses on a methodological comparison for theophylline data but does not report the specific quantitative pharmacokinetic parameter values (CL, V, etc.) in the provided text. |
| popPK | Katsiotis_2023 | irrelevant | 0 | 0 | The paper focuses on pharmaceutical formulation and in-vitro drug release kinetics using 3D printing, not in-vivo pharmacokinetics or population PK modeling. |
| popPK | Kaye_2000 | irrelevant | 0 | 0 | The paper is a review of ropinirole pharmacokinetics; theophylline is only mentioned as a CYP1A2 substrate in a drug interaction context with no PK parameters reported. |
| popPK | Kumar_2006 | irrelevant | 0 | 0 | Theophylline is only a co-administered comparator drug in a study focused on the pharmacokinetics of centchroman in rats. |
| popPK | Ma_2016 | irrelevant | 3 | 3 | This is a review article summarizing existing studies rather than reporting original data from a single primary pharmacokinetic study. |
| popPK | Marin_2026_PAGE | irrelevant | 0 | 0 | This is a methodological paper describing a machine learning framework for PK, using theophylline only as a benchmark dataset to report error metrics (log-RMSE) rather than estimating and reporting quantitative PK parameters (CL, V, etc.). |
| popPK | Ragazzi_1989 | irrelevant | 0 | 0 | The paper investigates the pharmacological effects (binding, relaxation) of methylxanthine thioderivatives (6-thiocaffeine and 6-thiotheophylline) in vitro and in vivo, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for theophylline itself. |
| popPK | Schaefer_1995 | irrelevant | 0 | 0 | The paper is a review on the pharmacokinetic development of quinolone antibiotics, and theophylline is only mentioned as a potential drug for interaction studies. |
| popPK | Siddiqui_2024 | irrelevant | 0 | 0 | The study is an in-vitro pharmacodynamic experiment measuring bronchodilatory effects (smooth muscle relaxation) using theophylline as a positive control, reporting no pharmacokinetic disposition parameters. |
| popPK | Sugimoto_2001 | irrelevant | 0 | 0 | The study investigates the mechanism of action (GABA receptor inhibition) of theophylline in vitro, not its pharmacokinetics or disposition parameters. |
| popPK | Thomson_1992 | irrelevant | 1 | 0 | The text is a general review of Bayesian parameter estimation methods and mentions theophylline only as a drug class where the technique is applied, providing no quantitative disposition parameters or specific study data. |
| popPK | Tornøe_2004 | irrelevant | 2 | 0 | This is a software/methodology paper illustrating the use of an R package with theophylline data, but no specific numeric PK parameters are provided in the evidence. |
| popPK | Tse_1982 | relevant | 8 | 2 | The paper reports a one-compartment PK model for theophylline in dogs, but the specific numeric parameter values are not present in the provided evidence text. |
| popPK | VoThanh_2025_PAGE | irrelevant | 1 | 1 | The paper is a simulation methodology study using theophylline only as a probe compound to validate a dose-finding tool, and it does not report original quantitative PK parameter estimates (CL, V, etc.) for theophylline. |
| popPK | Yalcin_2022 | irrelevant | 1 | 0 | The paper is a systematic review of ECMO's effect on drug PK in neonates; while theophylline is listed as a drug included in the search, no specific quantitative PK parameters for theophylline are reported in the provided text (it is only mentioned in the abstract and drug list). |
| popPK | Świerczek_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of "compound 34," a novel theophylline derivative and PDE4/7 inhibitor, rather than theophylline itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btheophylline%5D&amp;body=Drug%3A%20theophylline%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_theophylline%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 00:59 UTC</sub>
