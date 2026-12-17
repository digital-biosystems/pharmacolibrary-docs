<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;(S)-Indapamide&quot;}]"></div>

# (S)-Indapamide

- **generic name:** (S)-Indapamide
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB07467](https://go.drugbank.com/drugs/DB07467) · **PubChem:** [CID 12598931](https://pubchem.ncbi.nlm.nih.gov/compound/12598931)
- **molar mass:** 365.835 g/mol (C16H16ClN3O3S) — DrugBank

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Grebow_1982_reference](drugs/drug_s_indapamide/SIndapamide_Grebow1982_reference.md) | — | 1-compartment (no model) | 0 | Grebow PE et al., Pharmacokinetics and bioavailability of…, European journal of clinica… (1982) | [10.1007/BF00548396](https://doi.org/10.1007/BF00548396) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from keyword rules on the title and abstract — no LLM answer yet).">rat</span> | [Lukeman_1987_R05_4864_binding](drugs/drug_s_indapamide/pd_Lukeman_1987_R05_4864_binding.md) | R05-4864 binding ← indapamide · inhibition effect | — | Lukeman DS et al., Interactions of diuretics with the peri…, The Journal of pharmacology… (1987) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (pig), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">pig</span> | [Turgeon_1994_IKs](drugs/drug_s_indapamide/pd_Turgeon_1994_IKs.md) | IKs current block ← indapamide · direct Emax (saturable) effect | — | Turgeon J et al., Block of IKs, the slow component of the…, Circulation research (1994) | [10.1161/01.res.75.5.879](https://doi.org/10.1161/01.res.75.5.879) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-17 12:22 | 4:47 | 0/1/0 | 2/0/0 | 0/0/0 | 227,214/16,399 | einfracz / qwen4.0-35b | 6 | 4/2 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 95 matched, 70 returned
- **screened:** 6  ·  **relevant:** 3
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_6 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Grebow_1981.pdf` | Grebow PE et al., Pharmacokinetics of indapamide in dogs, Journal of pharmaceutical s… (1981) | popPK | 7 | [10.1002/jps.2600701205](https://doi.org/10.1002/jps.2600701205) | [7320842](https://pubmed.ncbi.nlm.nih.gov/7320842) | The abstract describes a PK study of indapamide in dogs with quantitative findings (bioavailability, clearance comparison), but no actual numeric parameter values (CL, V, t½, etc.) are present in the provided evidence. |
| `Grebow_1982.pdf` | Grebow PE et al., Pharmacokinetics and bioavailability of…, European journal of clinica… (1982) | popPK | 6 | [10.1007/BF00548396](https://doi.org/10.1007/BF00548396) | [7106164](https://pubmed.ncbi.nlm.nih.gov/7106164) | Reports quantitative PK parameters (half-life 15 h, clearance 20 ml/min, AUC, Cmax, tmax) for indapamide in humans, but no volume of distribution or compartmental model details are provided. |
| `Klunk_1983.pdf` | Klunk LJ et al., The disposition of 14C-indapamide in man, Journal of clinical pharmac… (1983) | popPK | 6 | [10.1002/j.1552-4604.1983.tb02751.x](https://doi.org/10.1002/j.1552-4604.1983.tb02751.x) | [6630587](https://pubmed.ncbi.nlm.nih.gov/6630587) | Reports quantitative PK parameters (clearance, half-life, absorption) for indapamide in humans, though limited to 4 subjects and mostly total radioactivity rather than full compartmental model parameters. |
| `Caruso_1983.pdf` | Caruso FS et al., Pharmacokinetics and clinical pharmacol…, American heart journal (1983) | popPK | 5 | [10.1016/0002-8703(83)90119-9](https://doi.org/10.1016/0002-8703(83)90119-9) | [6869203](https://pubmed.ncbi.nlm.nih.gov/6869203) | Review article on indapamide PK with only qualitative/semi-quantitative values (t1/2 ~16 h, Tmax ~2.3 h, protein binding ~76%); no formal compartmental model or full numeric parameter table is present in the evidence. |
| `Li_2013.pdf` | Li G et al., Pharmacokinetics and bioequivalence stu…, Drug research (2013) | popPK | 5 | [10.1055/s-0032-1331181](https://doi.org/10.1055/s-0032-1331181) | [23447043](https://pubmed.ncbi.nlm.nih.gov/23447043) | Reports non-compartmental PK parameters (Cmax, Tmax, t1/2, AUC) for indapamide in humans, but no population-PK model or clearance/volume values are provided. |
| `Schiavi_2000.pdf` | Schiavi P et al., Pharmacokinetics of sustained and immed…, Fundamental & clinical phar… (2000) | popPK | 5 | [10.1111/j.1472-8206.2000.tb00402.x](https://doi.org/10.1111/j.1472-8206.2000.tb00402.x) | [10796061](https://pubmed.ncbi.nlm.nih.gov/10796061) | The study reports PK parameters (AUC, Cmax, t1/2, tmax) for indapamide in humans, but no formal compartmental/population-PK model parameters (CL, V, Q, ka) are explicitly provided in the extracted evidence; only descriptive PK values are given. |

<sub>queue written 2026-12-17 12:21 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Acchiardo_1983 | irrelevant | 3 | 0 | The abstract mentions pharmacokinetics in the title but provides no quantitative PK parameter values (CL, V, t1/2, etc.) in the extracted evidence. |
| popPK | Beermann_1987 | relevant | 4 | 5 | Review article that reports some quantitative PK values for indapamide (V=25 L, t1/2=15 h, CLr=0.3 L/h, CLnr=0.9 L/h) but these are summary values from a review, not original population-PK parameters. |
| popPK | Bihari_2016 | irrelevant | 0 | 0 | This is a clinical pharmacodynamic study examining natriuresis and diuresis outcomes, not a pharmacokinetic study; no PK parameters (CL, V, ka, half-life, compartmental model) are reported for indapamide. |
| popPK | Burke_1983 | irrelevant | 1 | 0 | This is a pharmacodynamic/physiological study of indapamide's renal haemodynamic and natriuretic effects in DOCA-salt hypertensive dogs; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Caruso_1983 | relevant | 5 | 2 | Review article on indapamide PK with only qualitative/semi-quantitative values (t1/2 ~16 h, Tmax ~2.3 h, protein binding ~76%); no formal compartmental model or full numeric parameter table is present in the evidence. |
| popPK | Chan_2012 | irrelevant | 0 | 0 | This is a narrative review of thiazide diuretics for antihypertensive efficacy in renal disease; no quantitative pharmacokinetic parameters for indapamide are reported. |
| popPK | Doucet_2001 | irrelevant | 0 | 0 | This is a renal function/pharmacodynamic study of a perindopril-indapamide combination in spontaneously hypertensive rats; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) for indapamide are reported. |
| popPK | Du_2013 | irrelevant | 3 | 0 | The paper describes a stereoselective PK study of indapamide enantiomers in rats, but no quantitative PK parameter values (CL, V, t1/2, AUC, Cmax, etc.) are present in the provided evidence — only method validation details are shown. |
| popPK | Fiset_1997 | irrelevant | 0 | 0 | This is an electrophysiology/pharmacodynamics study of indapamide's effect on cardiac ion currents (IKs block) and interaction with dl-sotalol; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Geelen_1999 | irrelevant | 0 | 0 | Indapamide is used only as an I(Ks) blocker in an isolated guinea pig heart electrophysiology study; no pharmacokinetic disposition parameters are reported. |
| popPK | Grebow_1981 | relevant | 7 | 2 | The abstract describes a PK study of indapamide in dogs with quantitative findings (bioavailability, clearance comparison), but no actual numeric parameter values (CL, V, t½, etc.) are present in the provided evidence. |
| popPK | Hanon_2015 | irrelevant | 0 | 0 | This is a retrospective efficacy/safety analysis of indapamide SR combined with amlodipine for blood pressure control; no pharmacokinetic or disposition parameters are reported. |
| popPK | Hutt_1994 | irrelevant | 3 | 2 | Only AUC values are reported for indapamide; no quantitative disposition parameters (CL, V, t1/2, ka) or compartmental/population-PK model are provided. |
| popPK | Jacobo-Delgado_2025 | irrelevant | 0 | 0 | Indapamide is mentioned only as a candidate drug for drug repositioning via in silico assays in a tuberculosis study; no pharmacokinetic parameters are reported. |
| popPK | Kanazawa_1990 | irrelevant | 0 | 0 | Indapamide is used only as one of several antihypertensive treatments; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Kopf_2001 | irrelevant | 0 | 0 | This is a clinical efficacy trial comparing perindopril and nitrendipine in diabetic nephropathy; indapamide is only an optional add-on, and no pharmacokinetic parameters are reported. |
| popPK | Lu_1998 | irrelevant | 0 | 0 | This is an in-vitro electrophysiology study of indapamide's ion channel blocking effects on canine atrial myocytes, not a pharmacokinetic study; no disposition parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Marre_2002 | irrelevant | 0 | 0 | This is a clinical efficacy study on microalbuminuria reduction comparing indapamide SR to enalapril; no pharmacokinetic or disposition parameters are reported. |
| popPK | Matsumoto_1999 | irrelevant | 0 | 0 | Indapamide is used only as an IKs blocker (pharmacological tool) in an electrophysiology study of guinea-pig atrial cells; no pharmacokinetic parameters are reported. |
| popPK | Meyrier_1998 | irrelevant | 4 | 1 | A population PK analysis was performed on indapamide, but no quantitative PK parameter values (CL, V, Q, ka, etc.) are present in the provided evidence; only a qualitative statement that AUC increased with renal failure severity. |
| popPK | Moussa_1998 | irrelevant | 0 | 0 | This is a case report of hyponatremic encephalopathy; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for indapamide. |
| popPK | Pedersen_1984 | irrelevant | 1 | 0 | This is a pharmacodynamic study measuring renal hemodynamics and blood pressure effects of indapamide, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Renaud_2004 | irrelevant | 0 | 0 | This is a pharmacodynamic/efficacy study of perindopril/indapamide combination on renal outcomes in obese Zucker rats; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Rezk_2021 | irrelevant | 2 | 1 | This is an analytical method development/validation paper for LC-MS/MS quantification; no pharmacokinetic parameters (CL, V, t1/2, AUC, Cmax) are reported in the evidence provided. |
| popPK | Schiavi_2000 | relevant | 5 | 4 | The study reports PK parameters (AUC, Cmax, t1/2, tmax) for indapamide in humans, but no formal compartmental/population-PK model parameters (CL, V, Q, ka) are explicitly provided in the extracted evidence; only descriptive PK values are given. |
| popPK | Seleznev_2023 | irrelevant | 1 | 1 | This is a therapeutic drug monitoring study measuring trough/peak serum concentrations of multiple antihypertensives (including indapamide) for adherence assessment; no population-PK parameters (CL, V, Q, ka) or compartmental modeling are reported for indapamide. |
| popPK | Tao_2018 | relevant | 4 | 6 | The paper reports non-compartmental PK parameters (Cmax, Tmax, t1/2, AUC) for indapamide in human plasma and whole blood, but no compartmental/population-PK model parameters (CL, V, Q, ka) are provided; the full Table 3 is truncated but some values appear in the extracted lines. |
| popPK | Turgeon_1994 | irrelevant | 0 | 0 | This is an in-vitro electrophysiology study of indapamide's ion channel blocking effects on guinea pig myocytes, not a pharmacokinetic study; no disposition parameters are reported. |
| popPK | Villarreal_1983 | irrelevant | 1 | 0 | This is a hemodynamic/renal function study of indapamide with no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) reported. |
| popPK | Wang_2014 | relevant | 4 | 2 | The study reports PK of indapamide (Cmax, AUC, apparent clearance changes by genotype) but no absolute numeric PK parameter values are present in the provided evidence; they likely reside in tables/figures not included. |
| popPK | Yan_2012 | relevant | 5 | 4 | In-vivo rat PK of indapamide is reported (AUC, t1/2z, MRT in Table 4), but the actual table with numeric PK values is not included in the provided evidence — only AUC values appear in the numeric lines. |
| popPK | Yaro_2014 | irrelevant | 2 | 1 | The study focuses on IVIVC correlation models (Fd vs Fa, Fp vs Fa) rather than reporting quantitative population-PK or compartmental PK parameters (CL, V, Q, ka) for indapamide; no numeric PK parameter values are present in the evidence. |
| popPK | Yi_2023 | irrelevant | 3 | 1 | Indapamide is only a co-administered drug in a DDI study; the PK parameters reported (Cmax, AUC ratios) are for EXP3174 (active metabolite of allisartan isoproxil), and no quantitative PK values for indapamide itself appear in the provided evidence. |
| popPK | Zhao_2024 | irrelevant | 0 | 0 | This is a statistical analysis plan for a clinical trial comparing antihypertensive combination therapies; indapamide is merely one component of a multi-drug regimen and no pharmacokinetic parameters are reported. |
| popPK | Zheng_2021 | irrelevant | 1 | 0 | This is an analytical method development/validation paper (UPLC-MS/MS) with no pharmacokinetic parameters reported; only calibration ranges and recovery data are given. |
| popPK | de_2011 | irrelevant | 1 | 0 | This is a narrative review of the perindopril/indapamide combination with no original quantitative PK parameter values reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bs_indapamide%5D&amp;body=Drug%3A%20s_indapamide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_s_indapamide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-17 12:21 UTC</sub>
