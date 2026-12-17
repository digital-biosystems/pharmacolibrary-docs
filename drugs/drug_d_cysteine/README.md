<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D-Cysteine&quot;}]"></div>

# D-Cysteine

- **generic name:** D-Cysteine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB03201](https://go.drugbank.com/drugs/DB03201) · **PubChem:** [CID 92851](https://pubchem.ncbi.nlm.nih.gov/compound/92851)
- **molar mass:** 121.158 g/mol (C3H7NO2S) — DrugBank

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM popPK screen).">in vitro</span> | [Chwalinska-Sadowska_1976_CI](drugs/drug_d_cysteine/pd_Chwalinska_Sadowska_1976_CI.md) | Chemotactic index ← D-Cysteine · direct linear effect | — | Chwalinska-Sadowska H et al., The effect of D-penicillamine on polymo…, The Journal of clinical inv… (1976) | [10.1172/JCI108540](https://doi.org/10.1172/JCI108540) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 17:18 | 6:39 | 0/0/0 | 0/1/0 | 0/0/0 | 260,613/9,709 | einfracz / qwen3.8-27b | 4 | 4/0 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 825 matched, 60 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Cheung_1998.pdf` | Cheung PY et al., Thiols protect the inhibition of myocar…, Archives of biochemistry an… (1998) | pd | 4 | [10.1006/abbi.1997.0496](https://doi.org/10.1006/abbi.1997.0496) | [9466826](https://www.ncbi.nlm.nih.gov/pubmed/9466826) | metadata signals extractable PD data (IC50) |
| `Herranz_1991.pdf` | Herranz R et al., Synergistic inhibition of aminopeptidas…, Archiv der Pharmazie (1991) | pd | 4 | [10.1002/ardp.19913240410](https://doi.org/10.1002/ardp.19913240410) | [1863202](https://www.ncbi.nlm.nih.gov/pubmed/1863202) | metadata signals extractable PD data (IC50) |
| `Lv_2019.pdf` | Lv M et al., Real-time monitoring of D-Ala-D-Ala dip…, Analytical biochemistry (2019) | pd | 4 | [10.1016/j.ab.2019.05.002](https://doi.org/10.1016/j.ab.2019.05.002) | [31071297](https://www.ncbi.nlm.nih.gov/pubmed/31071297) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 17:18 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Baroutis_2026 | irrelevant | 0 | 0 | The paper investigates the mechanism of verteporfin-induced protein cross-linking in cell lines and does not report pharmacokinetic parameters for d_cysteine. |
| popPK | Biesdorf_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Cofetuzumab Pelidotin (an antibody-drug conjugate) and its payload, not d_cysteine. |
| popPK | Brittebo_1992 | irrelevant | 0 | 0 | The study focuses on the toxicity and covalent binding of the herbicide dichlobenil in mice, using N-acetyl-D-cysteine only as a modulator, and does not report pharmacokinetic parameters for D-cysteine. |
| popPK | Buhl_2026 | irrelevant | 0 | 0 | The paper focuses on cell surface proteomics and CAR T cell therapy for rhabdoid tumors, containing no pharmacokinetic data for d_cysteine. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper focuses on the mechanism of action of MYST acetyltransferase inhibitors in cell lines and does not report pharmacokinetic parameters for d_cysteine. |
| popPK | Cheng_2026 | irrelevant | 0 | 0 | The paper is a review of pharmacometrics in antibody-drug conjugate development and does not report any pharmacokinetic parameters for d_cysteine. |
| popPK | Clements_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of belantamab mafodotin, not d_cysteine. |
| popPK | Dos_2026 | irrelevant | 0 | 0 | The paper is a computational study on antimicrobial peptides for SARS-CoV-2 and contains no pharmacokinetic data for d_cysteine. |
| popPK | Dreisin_1979 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of ciliary activity and does not report any pharmacokinetic parameters for D-cysteine. |
| popPK | Edson_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of etelcalcetide, where d-cysteine is merely a structural component, not the subject drug. |
| popPK | Ge_2026 | irrelevant | 0 | 0 | The paper describes a deep learning framework for designing conotoxin peptides and contains no pharmacokinetic data for d_cysteine. |
| popPK | Huang_2015 | irrelevant | 0 | 0 | The study focuses on the synthesis and biodistribution of a radiolabeled PET tracer (S-11C-methyl-D-cysteine) for imaging, not on the pharmacokinetic parameters (CL, V, etc.) of D-cysteine itself. |
| popPK | Hussain_1997 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of GTN relaxation in rabbit tissue, not a pharmacokinetic study of d-cysteine. |
| popPK | Jin_2026 | irrelevant | 0 | 0 | The paper describes a chemical method for peptide bicyclization and phage display screening, not a pharmacokinetic study of d-cysteine. |
| popPK | Kendell_2026 | irrelevant | 0 | 0 | The paper describes a T-cell engager platform and computational dosing framework for cancer immunotherapy, with no mention of d_cysteine or its pharmacokinetics. |
| PGx | Kharbech_2022 | not_relevant | 0 | 0 | The paper studies plant physiology (maize seedlings) and metabolic responses to stress, not human pharmacogenomics or drug PK/PD. |
| popPK | Kim_2026 | irrelevant | 0 | 0 | The paper is a structural and mechanistic study of NMDA receptors and does not report pharmacokinetic parameters for d_cysteine. |
| popPK | Kim_2026_2 | irrelevant | 0 | 0 | The paper investigates the anti-tumor effects of WAY-316606 in melanoma and does not report pharmacokinetic parameters for d_cysteine. |
| popPK | Knauss_2023 | irrelevant | 0 | 0 | The study is a behavioral pharmacology experiment (conditioned place preference) evaluating the effects of D-cysteine ethylester on fentanyl reward, and it does not report any pharmacokinetic parameters (CL, V, ka, etc.) for the drug. |
| popPK | Lagache_2026 | irrelevant | 0 | 0 | The paper focuses on spatial proteomics and tumoroid models for breast cancer therapy guidance and does not report pharmacokinetic parameters for d_cysteine. |
| popPK | Lau_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of paracetamol and its metabolites, not d-cysteine. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of PF-06804103, not d_cysteine. |
| popPK | Li_2026_2 | irrelevant | 0 | 0 | The paper focuses on cardiac repair and macrophage metabolism (ENO1) following myocardial infarction and does not report pharmacokinetic parameters for d_cysteine. |
| popPK | Liang_2026 | irrelevant | 0 | 0 | The paper describes the optimization of covalent BMX kinase inhibitors and their in vitro activity, containing no pharmacokinetic data for d-cysteine. |
| popPK | Liu_2016 | irrelevant | 0 | 0 | The study focuses on the vasodilatory effects and pharmacokinetics of S-nitrosothiols (L-cysNO, GSNO), using S-nitroso-D-cysteine (D-cysNO) only as a membrane-impermeable comparator, and does not report PK parameters for D-cysteine itself. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper describes the discovery of a TRPV1 pentapeptide inhibitor and its anti-allergic efficacy, containing no pharmacokinetic data for d_cysteine. |
| popPK | Ramesh_2025 | irrelevant | 0 | 0 | The paper models the progression of kidney disease (eGFR decline) in ADTKD patients and does not report pharmacokinetic parameters for d_cysteine. |
| popPK | Sala_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of deoxydidehydronucleosides (ddhN) in rats, not d_cysteine. |
| popPK | Schwartz_2026 | irrelevant | 0 | 0 | The paper studies microbiome-antibiotic-immune interactions in mice and does not report pharmacokinetic parameters for d_cysteine. |
| popPK | Schwegler_2026 | irrelevant | 0 | 0 | The paper focuses on protein surface dynamics and chemically induced dimerization of a parasitic enzyme, containing no pharmacokinetic data for d_cysteine. |
| popPK | Siame_2026 | irrelevant | 0 | 0 | The paper is an in silico study on garlic-derived compounds for breast cancer and does not report pharmacokinetic parameters for d-cysteine. |
| popPK | Su_2025 | irrelevant | 0 | 0 | The paper describes nanoparticle-cell conjugation strategies and does not report pharmacokinetic parameters for d_cysteine. |
| popPK | Subramanian_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the peptide drug AMG 416 (etelcalcetide), not d-cysteine, which is merely a structural component of the peptide. |
| popPK | Subramanian_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of etelcalcetide, not d-cysteine, which is only mentioned as a component of the peptide structure. |
| popPK | Sun_2026 | irrelevant | 0 | 0 | The paper describes an analytical method for quantifying PEG impurities in peptide drugs and does not involve d_cysteine or its pharmacokinetics. |
| popPK | Tharmalingam_2026 | irrelevant | 0 | 0 | The paper studies a nitrofuran derivative (CLI-19-009) for H. pylori infection and does not report pharmacokinetic parameters for d-cysteine. |
| popPK | Tomasek_2026 | irrelevant | 0 | 0 | The paper investigates the mechanism of action of a bacterial lysate (OM-89) on bladder epithelium and bacterial clearance, not the pharmacokinetics of d-cysteine. |
| popPK | Warnecke_2009 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of S-nitrosoalbumin (SNALB) in rats, and D-cysteine is only used as a co-administered agent to test blood pressure effects, not as the subject of PK analysis. |
| PGx | Westensee_2023 | not_relevant | 0 | 0 | The paper describes a synthetic biology system for sensing CYP1A2 activity using d-cysteine as a chemical signal, not a pharmacogenomic study of d-cysteine as a drug. |
| popPK | Widiandani_2026 | irrelevant | 0 | 0 | The paper studies pinostrobin pentanoate in breast cancer cells and does not involve d_cysteine pharmacokinetics. |
| popPK | Wu_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of paracetamol, and d_cysteine (PCM-cysteine) is only mentioned as a metabolite, not the subject drug. |
| popPK | Wu_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of paracetamol and its metabolites, not d_cysteine. |
| popPK | Zheng_2024 | irrelevant | 0 | 0 | The paper describes an antimicrobial nanoplatform using d-cysteine as a functional group for bacterial targeting, not a pharmacokinetic study of d-cysteine as a drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bd_cysteine%5D&amp;body=Drug%3A%20d_cysteine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_d_cysteine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
