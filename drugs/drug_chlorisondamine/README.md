<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Chlorisondamine&quot;}]"></div>

# Chlorisondamine

- **generic name:** Chlorisondamine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB19358](https://go.drugbank.com/drugs/DB19358) · **PubChem:** none
- **molar mass:** 358.13 g/mol (C14H20Cl4N2) — DrugBank
- **groups:** approved

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Chlorisondamine">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Clarke_1996_3H_DA_release](drugs/drug_chlorisondamine/pd_Clarke_1996_3H_DA_release.md) | [3H]-dopamine release from striatal synaptosomes ← chlorisondamine · direct sigmoid Emax (Hill) effect | — | Clarke PB et al., Release of [3H]-noradrenaline from rat…, British journal of pharmaco… (1996) | [10.1111/j.1476-5381.1996.tb15232.x](https://doi.org/10.1111/j.1476-5381.1996.tb15232.x) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Clarke_1996_3H_NA_release](drugs/drug_chlorisondamine/pd_Clarke_1996_3H_NA_release.md) | [3H]-noradrenaline release from hippocampal synaptosomes ← chlorisondamine · direct sigmoid Emax (Hill) effect | — | Clarke PB et al., Release of [3H]-noradrenaline from rat…, British journal of pharmaco… (1996) | [10.1111/j.1476-5381.1996.tb15232.x](https://doi.org/10.1111/j.1476-5381.1996.tb15232.x) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 19:40 | 3:12 | 0/0/0 | 2/0/0 | 0/0/0 | 220,560/8,389 | einfracz / qwen3.8-27b | 4 | 4/0 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 49 matched, 40 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Rinder_1996.pdf` | Rinder J et al., Capsaicin-, resiniferatoxin-, and lacti…, Pharmacology & toxicology (1996) | pd | 4 | [10.1111/j.1600-0773.1996.tb01384.x](https://doi.org/10.1111/j.1600-0773.1996.tb01384.x) | [8737969](https://www.ncbi.nlm.nih.gov/pubmed/8737969) | metadata signals extractable PD data (IC50) |
| `Riviere_1993.pdf` | Riviere PJ et al., Effects of neuropeptide Y, peptide YY a…, The Journal of pharmacology… (1993) | pd | 4 |  | [8450462](https://www.ncbi.nlm.nih.gov/pubmed/8450462) | metadata signals extractable PD data (concentration-effect) |

<sub>queue written 2026-12-11 19:40 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alfieri_2007 | irrelevant | 0 | 0 | Chlorisondamine is used only as a ganglion-blocking tool in a pharmacodynamic study of a diterpenoid, with no pharmacokinetic parameters reported. |
| popPK | Briggs_2006 | irrelevant | 0 | 0 | The paper is an in-vitro study on nicotinic acetylcholine receptor subtypes and chlorisondamine is used only as a pharmacological probe/antagonist, not a subject of PK analysis. |
| popPK | Chelly_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of nicardipine, and chlorisondamine is only used as a ganglionic blocker (comparator tool) to assess pharmacodynamic interactions. |
| popPK | Clarke_1984 | irrelevant | 0 | 0 | The study investigates the physiological effects of nicotine on food and water intake in rats, with chlorisondamine used only as an ineffective comparator for ganglionic blockade, and contains no pharmacokinetic parameters for chlorisondamine. |
| popPK | Clarke_1994 | irrelevant | 0 | 0 | The paper investigates the mechanism of chlorisondamine's persistent nicotinic blockade using behavioral, histological, binding, and electrophysiological assays, but contains no pharmacokinetic data (clearance, volume, half-life). |
| popPK | Clarke_1995 | irrelevant | 0 | 0 | The paper is an in-vitro neurotoxicology study where chlorisondamine is used only as a nicotinic antagonist to probe mechanism, and no pharmacokinetic parameters for chlorisondamine are reported. |
| popPK | Clarke_1996 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological analysis of neurotransmitter release using chlorisondamine as a nicotinic antagonist, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Daly_1991 | irrelevant | 0 | 0 | This is an in vitro receptor pharmacology study measuring sodium flux and receptor binding, not a pharmacokinetic study of chlorisondamine disposition. |
| popPK | Fudala_1987 | irrelevant | 0 | 0 | The study is a behavioral pharmacology experiment investigating nicotine conditioning in rats, using chlorisondamine only as a mechanistic tool to block aversion, with no pharmacokinetic parameters reported. |
| popPK | Herin_2003 | irrelevant | 0 | 0 | Chlorisondamine is used as a neurohumoral blocker to study vascular responsiveness to angiotensin II, not as the subject of a pharmacokinetic study. |
| PGx | Khokhar_2010 | not_relevant | 0 | 0 | The paper investigates nicotine induction of CYP2B in rats and mentions chlorisondamine only as an experimental tool to rule out nAChR involvement, not as a drug whose PK/PD is being analyzed for pharmacogenomic effects. |
| popPK | Kim_1996 | irrelevant | 0 | 0 | The study focuses on the physiological role of muscarinic receptors in ganglionic transmission in rabbits using chlorisondamine as a pharmacological tool, and does not report pharmacokinetic parameters like clearance or volume. |
| popPK | Laird_2008 | irrelevant | 0 | 0 | Chlorisondamine is used only as a ganglionic blocking agent to eliminate central components of the cardiovascular response, not as the subject of pharmacokinetic analysis; no PK parameters are reported. |
| popPK | Lefever_1975 | irrelevant | 0 | 0 | The study is a pharmacological investigation of receptor sensitivity in rabbit stomach tissue and does not report pharmacokinetic disposition parameters (CL, V, t1/2) for chlorisondamine. |
| popPK | Ma_1999 | irrelevant | 0 | 0 | Chlorisondamine is used as a pharmacological tool (sympathetic ganglion blocker) in a nitrate tolerance study in rats, with no pharmacokinetic parameters reported for chlorisondamine itself. |
| popPK | Mori_2001 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of halothane on nicotinic receptors using chlorisondamine as a tool compound, not the pharmacokinetics of chlorisondamine. |
| popPK | Paciorek_1984 | irrelevant | 0 | 0 | The study focuses on receptor selectivity and pharmacodynamics in rats, using chlorisondamine only as a control agent to induce hypotension, without reporting any pharmacokinetic parameters for it. |
| popPK | Reuben_1998 | irrelevant | 0 | 0 | The study investigates the mechanism of persistent nicotinic blockade (neurotoxicity/receptor interaction) via synaptosomal release and autoradiography, not pharmacokinetic parameters (CL, V, t1/2). |
| popPK | Rinder_1996 | irrelevant | 0 | 0 | Chlorisondamine is used as a pharmacological tool to block sympathetic reflexes in a vascular physiology study, with no pharmacokinetic parameters reported. |
| popPK | Riviere_1993 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of ion transport where chlorisondamine is used solely as a ganglionic blocker/control agent, and no pharmacokinetic parameters are reported. |
| popPK | Sabra_2000 | irrelevant | 0 | 0 | The study is a pharmacodynamic analysis of cardiac adrenergic responses in cats, with chlorisondamine used as a pharmacological tool for receptor/channel blockade, not for pharmacokinetic parameter estimation. |
| popPK | Solomon_1989 | irrelevant | 0 | 0 | The study focuses on the pharmacology of clonidine, and chlorisondamine is only mentioned as an antagonist that was tested, with no pharmacokinetic parameters reported for it. |
| popPK | Stone_2001 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamic effects of chlorisondamine on ocular growth and myopia in chicks, not on the pharmacokinetic disposition parameters of the drug. |
| popPK | Tella_1992 | irrelevant | 0 | 0 | Chlorisondamine is used as a pharmacological tool/comparator to characterize cocaine's effects, not as the subject drug for PK parameter estimation. |
| popPK | Tella_1996 | irrelevant | 0 | 0 | The paper is a pharmacodynamic study on cocaine in rats, where chlorisondamine is used only as a ganglionic blocker tool drug to dissect mechanisms, with no PK parameters reported. |
| popPK | Truett_1996 | irrelevant | 0 | 0 | Chlorisondamine is used as a ganglionic blocker to facilitate physiological measurements (autonomic control of blood pressure/heart rate) rather than as the subject of a pharmacokinetic study. |
| popPK | el-Bizri_1994 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of receptor pharmacology (dopamine release) and does not report pharmacokinetic disposition parameters (CL, V, etc.) for chlorisondamine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bchlorisondamine%5D&amp;body=Drug%3A%20chlorisondamine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_chlorisondamine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
