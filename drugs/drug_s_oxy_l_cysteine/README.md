<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;S-oxy-L-cysteine&quot;}]"></div>

# S-oxy-L-cysteine

- **generic name:** S-oxy-L-cysteine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB03382](https://go.drugbank.com/drugs/DB03382) · **PubChem:** [CID 49866839](https://pubchem.ncbi.nlm.nih.gov/compound/49866839)
- **molar mass:** 137.158 g/mol (C3H7NO3S) — DrugBank

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 19:15 | 3:23 | 0/0/0 | 0/0/0 | 0/0/0 | 111,044/3,635 | einfracz / qwen3.8-27b | 3 | 3/0 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 15 matched, 15 returned
- **screened:** 4  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Amano_2015.pdf` | Amano H et al., Metabolism, excretion, and pharmacokine…, Drug metabolism and disposi… (2015) | popPK | 10 | [10.1124/dmd.115.063230](https://doi.org/10.1124/dmd.115.063230) | [25681129](https://pubmed.ncbi.nlm.nih.gov/25681129) | The study reports quantitative PK parameters (bioavailability, renal clearance, half-life) for S-allyl-L-cysteine in rats and dogs, though specific values for volume of distribution and intercompartmental clearance are not explicitly listed in the provided text. |

<sub>queue written 2026-12-15 19:15 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abo_2022 | irrelevant | 0 | 0 | The paper studies the anticancer effects of a pharmacological pair (enzyme/substrate) and reports IC50 values and tumor growth inhibition, but contains no pharmacokinetic parameters (CL, V, ka, etc.) for s_oxy_l_cysteine. |
| popPK | Kasper_2016 | irrelevant | 0 | 0 | The paper studies the mechanism of action of S-phenyl-l-cysteine sulfoxide on Pseudomonas aeruginosa quorum sensing, not the pharmacokinetics of s_oxy_l_cysteine. |
| popPK | Kobayashi_2021 | irrelevant | 0 | 0 | The paper describes a chemical synthesis method for peptide cyclization using cysteine sulfoxide, not a pharmacokinetic study of s-oxy-L-cysteine. |
| popPK | Kumari_2002 | irrelevant | 0 | 0 | The study investigates the antidiabetic and antioxidant effects of S-methyl cysteine sulfoxide, not the pharmacokinetics of s_oxy_l_cysteine. |
| PGx | McCallum_2011 | not_relevant | 0 | 0 | The paper studies sulfur metabolism in onion plants, not human pharmacogenomics or the pharmacokinetics of s-oxy-l-cysteine. |
| popPK | McNamara_2023 | irrelevant | 0 | 0 | The study focuses on S-methyl cysteine sulfoxide (SMCSO) as a biomarker for broccoli intake, not the pharmacokinetics of S-oxy-L-cysteine. |
| popPK | Mehrzia_2006 | irrelevant | 0 | 0 | The study investigates the metabolic effects of garlic extract on glucose and cholesterol in rats, and explicitly states the active agent is different from S-allyl-cysteine-sulfoxide, with no PK parameters reported for the target drug. |
| popPK | Miron_2003 | irrelevant | 0 | 0 | The paper focuses on the antitumor efficacy of allicin generation and does not report pharmacokinetic parameters for s_oxy_l_cysteine. |
| popPK | Park_2017 | irrelevant | 0 | 0 | The study investigates (S)-Allyl-l-cysteine, which is a different compound from the target drug s_oxy_l_cysteine. |
| popPK | Rabinkov_1998 | irrelevant | 0 | 0 | The paper investigates the mechanism of action of allicin and its interaction with thiols/enzymes, not the pharmacokinetics of s_oxy_l_cysteine. |
| popPK | Sanders_1988 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of n-butyl acrylate, not s-oxy-L-cysteine. |
| popPK | Waters_2020 | irrelevant | 0 | 0 | The paper is a structural and in vitro mechanistic study of S-carboxymethyl-L-cysteine (CMC) and its metabolite, containing no pharmacokinetic parameters. |
| popPK | Wetli_2005 | irrelevant | 0 | 0 | The paper identifies a compound (GPCS) from onion that inhibits osteoclasts, but it is not a pharmacokinetic study of s_oxy_l_cysteine and reports no PK parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bs_oxy_l_cysteine%5D&amp;body=Drug%3A%20s_oxy_l_cysteine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_s_oxy_l_cysteine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
