<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Darexaban&quot;}]"></div>

# Darexaban

- **generic name:** Darexaban
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12289](https://go.drugbank.com/drugs/DB12289) · **PubChem:** [CID 9912771](https://pubchem.ncbi.nlm.nih.gov/compound/9912771)
- **molar mass:** 474.561 g/mol (C27H30N4O4) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Darexaban">Wikipedia</a></small></p>

## popPK records

_not available_

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=darexaban).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: F10 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-17 03:04 | 1:42 | 0/0/0 | 0/0/0 | 0/0/0 | 1,740/130 | einfracz / qwen4.0-35b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 40 matched, 35 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Kadokura_2013.pdf` | Kadokura T et al., Clinical Pharmacokinetics, Pharmacodyna…, Clinical pharmacology in dr… (2013) | popPK | 7 | [10.1002/cpdd.50](https://doi.org/10.1002/cpdd.50) | [27121937](https://pubmed.ncbi.nlm.nih.gov/27121937) | The abstract describes PK of darexaban (via its active glucuronide metabolite) in healthy elderly Japanese subjects, but no numeric PK parameter values (CL, V, t1/2, ka) are present in the provided evidence — they likely reside in tables/figures not included. |
| `Kadokura_2013_2.pdf` | Kadokura T et al., Clinical pharmacokinetics, pharmacodyna…, Biopharmaceutics & drug dis… (2013) | popPK | 5 | [10.1002/bdd.1858](https://doi.org/10.1002/bdd.1858) | [23929659](https://pubmed.ncbi.nlm.nih.gov/23929659) | This is a clinical PK study of darexaban in humans, but the evidence contains only the abstract with qualitative PK descriptions (Cmax, AUC dose-dependency) and no actual numeric parameter values (CL, V, t1/2, ka) are present. |
| `Groenendaal_2013.pdf` | Groenendaal D et al., The pharmacokinetics of darexaban are n…, British journal of clinical… (2013) | pgx | 7 | [10.1111/j.1365-2125.2012.04346.x](https://doi.org/10.1111/j.1365-2125.2012.04346.x) | [22642721](https://www.ncbi.nlm.nih.gov/pubmed/22642721) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |

<sub>queue written 2026-12-17 03:04 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Costopoulos_2013 | irrelevant | 1 | 0 | This is a narrative review of novel oral anticoagulants in ACS; darexaban is mentioned only as one of several agents with no quantitative PK parameters reported. |
| popPK | Davis_2011 | irrelevant | 1 | 0 | This is a narrative review of anticoagulants for AF/ACS; darexaban is only briefly mentioned with no original quantitative PK parameters reported. |
| popPK | Deftereos_2012 | irrelevant | 1 | 0 | This is a narrative review of novel oral anticoagulants in ACS; darexaban is only briefly mentioned as one of several agents, with no quantitative PK parameters reported. |
| popPK | Feng_2015 | irrelevant | 0 | 0 | This is a systematic review/meta-analysis of efficacy and safety outcomes (VTE, bleeding) for factor Xa inhibitors; no pharmacokinetic parameters (CL, V, Q, ka, half-life) for darexaban are reported. |
| popPK | Funatsu_2012 | irrelevant | 1 | 0 | This is a pharmacodynamic study measuring thrombus weight and FXa activity in a rabbit thrombosis model; no quantitative PK parameters (CL, V, Q, ka, half-life) for darexaban are reported. |
| popPK | Groenendaal_2013 | irrelevant | 0 | 0 | no_text gate: only 143 chars of text extracted (&lt; 400) |
| PGx | Groenendaal_2013 | not_relevant | 0 | 0 | Rifampicin is a drug-drug interaction (DDI) study involving P-gp/CYP3A4 induction, not a pharmacogenomic (gene variant/genotype) effect on darexaban PK/PD. |
| popPK | Groenendaal_2014 | irrelevant | 3 | 1 | This is a drug-drug interaction study reporting only AUC and Cmax ratios; no compartmental PK parameters (CL, V, Q, ka, half-life) for darexaban are provided in the evidence. |
| popPK | Huber_2013 | irrelevant | 0 | 0 | This is a clinical review about dabigatran etexilate for stroke prevention in AF; darexaban is not the subject drug and no PK parameters are reported. |
| popPK | Kadokura_2013 | relevant | 7 | 2 | The abstract describes PK of darexaban (via its active glucuronide metabolite) in healthy elderly Japanese subjects, but no numeric PK parameter values (CL, V, t1/2, ka) are present in the provided evidence — they likely reside in tables/figures not included. |
| popPK | Kadokura_2013_2 | relevant | 5 | 2 | This is a clinical PK study of darexaban in humans, but the evidence contains only the abstract with qualitative PK descriptions (Cmax, AUC dose-dependency) and no actual numeric parameter values (CL, V, t1/2, ka) are present. |
| popPK | Kadokura_2013_3 | irrelevant | 3 | 2 | This is a food-effect bioequivalence study reporting only AUC and Cmax ratios (fed/fasted), not quantitative disposition parameters (CL, V, Q, ka) or a compartmental/population-PK model for darexaban. |
| popPK | Kadokura_2014 | irrelevant | 2 | 1 | Darexaban is used as a perpetrator drug to assess a drug-drug interaction with digoxin; no quantitative PK disposition parameters (CL, V, Q, ka) for darexaban are reported in the evidence. |
| popPK | Lip_2015 | irrelevant | 1 | 0 | This is a Phase II clinical efficacy/safety dose-finding trial reporting bleeding events and D-dimer levels, with no quantitative pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) for darexaban. |
| popPK | Lippi_2019 | irrelevant | 1 | 0 | This is a narrative review of DOACs with no original quantitative pharmacokinetic parameter values for darexaban. |
| popPK | Rao_2017 | irrelevant | 2 | 0 | This is a narrative review of three FXa inhibitors with no original quantitative PK parameter values for darexaban presented in the evidence. |
| popPK | Renda_2013 | irrelevant | 1 | 0 | This is a narrative review/commentary on NOAC dosing regimens with no original quantitative PK parameter values for darexaban. |
| popPK | Romualdi_2011 | irrelevant | 0 | 0 | This is a narrative review of factor Xa inhibitors (rivaroxaban, apixaban) with no quantitative PK parameters for darexaban; darexaban is not even the focus. |
| popPK | Rubboli_2013 | irrelevant | 1 | 0 | This is a narrative review on combination antithrombotic therapy; darexaban is mentioned only as one of several NOACs with no quantitative PK parameters reported. |
| popPK | Shiraga_2012 | irrelevant | 1 | 0 | This is an in-vitro microsomal/recombinant enzyme identification study reporting Km values for UGT-mediated glucuronidation, not in-vivo pharmacokinetic disposition parameters (CL, V, Q, ka) for darexaban. |
| popPK | Shiraga_2012_2 | irrelevant | 1 | 0 | This is an in-vitro metabolism/identification of enzymes (FMO, UGT) study with no quantitative pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) reported for darexaban or its metabolites. |
| popPK | Steg_2011 | irrelevant | 1 | 0 | This is a phase II safety/tolerability/efficacy clinical trial (RUBY-1) reporting bleeding rates and clinical outcomes, not pharmacokinetic disposition parameters; only a brief background mention of half-life (14–18 h) without any quantitative PK model or parameter estimates. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdarexaban%5D&amp;body=Drug%3A%20darexaban%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_darexaban%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
