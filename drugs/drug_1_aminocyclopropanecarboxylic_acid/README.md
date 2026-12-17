<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;1-Aminocyclopropanecarboxylic Acid&quot;}]"></div>

# 1-Aminocyclopropanecarboxylic Acid

- **generic name:** 1-Aminocyclopropanecarboxylic Acid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB02085](https://go.drugbank.com/drugs/DB02085) · **PubChem:** [CID 535](https://pubchem.ncbi.nlm.nih.gov/compound/535)
- **molar mass:** 101.1039 g/mol (C4H7NO2) — DrugBank

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [McNamara_1990_LDH](drugs/drug_1_aminocyclopropanecarboxylic_acid/pd_McNamara_1990_LDH.md) | lactate dehydrogenase (LDH) released ← 1_aminocyclopropanecarboxylic_acid · direct sigmoid Emax (Hill) effect | — | McNamara D et al., Dual effect of glycine on NMDA-induced…, The Journal of neuroscience… (1990) | [10.1523/JNEUROSCI.10-12-03970.1990](https://doi.org/10.1523/JNEUROSCI.10-12-03970.1990) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 15:27 | 3:13 | 0/0/0 | 1/0/0 | 0/0/0 | 87,889/5,484 | einfracz / qwen3.8-27b | 1 | 1/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 43 matched, 32 returned
- **screened:** 2  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Cherkofsky_1995.pdf` | Cherkofsky SC, 1-Aminocyclopropanecarboxylic acid: mou…, Journal of pharmaceutical s… (1995) | popPK | 10 | [10.1002/jps.2600841016](https://doi.org/10.1002/jps.2600841016) | [8801339](https://pubmed.ncbi.nlm.nih.gov/8801339) | The abstract provides specific quantitative pharmacokinetic parameters (half-life, volume of distribution, and qualitative clearance descriptions) for 1-aminocyclopropanecarboxylic acid across multiple species including humans. |
| `Clos_1996.pdf` | Clos MV et al., Effect of 1-aminocyclopropanecarboxylic…, British journal of pharmaco… (1996) | pd | 4 | [10.1111/j.1476-5381.1996.tb15484.x](https://doi.org/10.1111/j.1476-5381.1996.tb15484.x) | [8799560](https://www.ncbi.nlm.nih.gov/pubmed/8799560) | metadata signals extractable PD data (Emax) |
| `Skolnick_1989.pdf` | Skolnick P et al., Blockade of N-methyl-D-aspartate induce…, Life sciences (1989) | pd | 4 | [10.1016/0024-3205(89)90274-9](https://doi.org/10.1016/0024-3205(89)90274-9) | [2685487](https://www.ncbi.nlm.nih.gov/pubmed/2685487) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 15:27 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Boje_1992 | irrelevant | 0 | 0 | The paper is a mechanistic study on NMDA neurotoxicity in embryonic chick retina using ACPC as a glycine receptor agonist, not a pharmacokinetic study. |
| popPK | Clos_1996 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of receptor binding and neurotransmitter release, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Filip_2000 | irrelevant | 0 | 0 | The study is a behavioral pharmacology experiment investigating discriminative stimuli in rats, not a pharmacokinetic study, and reports no disposition parameters for 1-aminocyclopropanecarboxylic acid. |
| popPK | Kizu_2017 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for diazoxide, not 1-aminocyclopropanecarboxylic acid. |
| popPK | McNamara_1990 | irrelevant | 0 | 0 | The paper is an in-vitro neurotoxicity study using 1-aminocyclopropanecarboxylic acid (ACC) as a pharmacological agonist to probe NMDA receptor mechanisms, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Miyagawa_2003 | irrelevant | 0 | 0 | The study investigates (14)C-aminocyclopentane carboxylic acid (ACPC) as an imaging tracer, not 1-aminocyclopropanecarboxylic acid (ACC), which is a different chemical compound. |
| popPK | Nahum-Levy_1999 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of receptor binding and channel activity, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Sasajima_2004 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ACPC (aminocyclopentane carboxylic acid) and AIB in glioma cell lines, not 1-aminocyclopropanecarboxylic acid (ACC). |
| popPK | Sheinin_2002 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of receptor binding and efficacy, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Singha_2026 | irrelevant | 0 | 0 | The paper is an in-vitro plant metabolomics study of *Decalepis hamiltonii* callus browning, not a pharmacokinetic study of 1-aminocyclopropanecarboxylic acid (ACC) as a drug. |
| popPK | Sureda_1996 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of ACPC's effect on NMDA receptors and calcium levels, not a pharmacokinetic study. |
| popPK | Viu_1998 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of NMDA receptor-mediated arachidonic acid release, not a pharmacokinetic study of 1-aminocyclopropanecarboxylic acid. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B1_aminocyclopropanecarboxylic_acid%5D&amp;body=Drug%3A%201_aminocyclopropanecarboxylic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_1_aminocyclopropanecarboxylic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
