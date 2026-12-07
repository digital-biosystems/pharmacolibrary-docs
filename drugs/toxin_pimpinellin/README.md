<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Pimpinellin&quot;}]"></div>

# Pimpinellin

- **generic name:** Pimpinellin
- **T3DB:** [T3D0822](http://www.t3db.ca/toxins/T3D0822) · **PubChem:** [CID 4825](https://pubchem.ncbi.nlm.nih.gov/compound/4825)

## About

Pimpinellin is a furocoumarin. Furocoumarins, are phototoxic and photocarcinogenic. They intercalate DNA and photochemically induce mutations. …

- **Category:** Plant Toxin, Food Toxin, Natural Toxin
- **Mechanism of toxicity:** Pimpinellin acts as antagonist of proteins with GABA receptor activity. The mechanism of action many furocoumarins is based on their ability to form photoadducts with DNA and other cellular components such as RNA, proteins, and several proteins found in the membrane such as phospholipases A2 and C, Ca-dependent and cAMPdependent protein-kinase and epidermal growth factor. …
- **Health effects:** The furocoumarin 8-methoxypsoralen is carcinogenic to humans, and possibly 5-methoxypsoralen as well. There is some evidence from mouse studies that other furocoumarins are carcinogenic when combined with exposure to UVA radiation. …
- **Carcinogenicity:** Not listed by IARC. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D0822">T3DB T3D0822</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 131-12-4</small></p>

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
| 2026-12-06 01:43 | 2:48 | 0/0/0 | 0/0/0 | 0/0/0 | 41,387/2,072 | ollama / glm-5.3-flash | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 3 matched, 3 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Qiu_2022.pdf` | Qiu J et al., Pharmacokinetic and excretion study of…, Analytical biochemistry (2022) | popPK | 8 | [10.1016/j.ab.2021.114407](https://doi.org/10.1016/j.ab.2021.114407) | [34637784](https://pubmed.ncbi.nlm.nih.gov/34637784) | Pimpinellin is one of the studied constituents in a rat PK/excretion study, but only LLOQ values appear here; actual pharmacokinetic parameters (Cmax, AUC, t1/2, excretion fractions) are not shown in the provided evidence and likely live in tables/figures not included. |

<sub>queue written 2026-12-06 01:43 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Qiu_2022 | relevant | 8 | 3 | Pimpinellin is one of the studied constituents in a rat PK/excretion study, but only LLOQ values appear here; actual pharmacokinetic parameters (Cmax, AUC, t1/2, excretion fractions) are not shown in the provided evidence and likely live in tables/figures not included. |
| popPK | Tao_2024 | irrelevant | 0 | 0 | A phytochemistry review of P. decursivum; pimpinellin has no reported kinetic parameters, and no numeric toxicokinetic values appear. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpimpinellin%5D&amp;body=Drug%3A%20pimpinellin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_pimpinellin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
