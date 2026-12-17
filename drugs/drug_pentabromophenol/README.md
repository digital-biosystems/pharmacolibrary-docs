<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Pentabromophenol&quot;}]"></div>

# Pentabromophenol

- **generic name:** Pentabromophenol
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB03167](https://go.drugbank.com/drugs/DB03167) · **PubChem:** [CID 11852](https://pubchem.ncbi.nlm.nih.gov/compound/11852)
- **molar mass:** 488.592 g/mol (C6HBr5O) — DrugBank

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.50).">in vitro</span> | [Shi_2026_5_R1](drugs/drug_pentabromophenol/pd_Shi_2026_5_R1.md) | 5α-reductase type 1 enzyme activity ← pentabromophenol · inhibition effect | — | Shi Y et al., Structural and mechanistic insights int…, Ecotoxicology and environme… (2026) | [10.1016/j.ecoenv.2026.119914](https://doi.org/10.1016/j.ecoenv.2026.119914) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Xie_2026_11_HSD2_activity](drugs/drug_pentabromophenol/pd_Xie_2026_11_HSD2_activity.md) | 11β-HSD2 enzyme inhibition (cortisol inactivation) ← pentabromophenol · inhibition effect | — | Xie L et al., Industrial phenolic compounds targeting…, Ecotoxicology and environme… (2026) | [10.1016/j.ecoenv.2026.120677](https://doi.org/10.1016/j.ecoenv.2026.120677) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 13:05 | 1:55 | 0/0/0 | 2/0/0 | 0/0/0 | 6,014/750 | einfracz / qwen4.0-35b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 4 matched, 4 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Dar_2019 | irrelevant | 0 | 0 | This is an aqueous ozonation degradation study of pentabromophenol, not a pharmacokinetic study, and it reports no disposition parameters. |
| popPK | Shi_2026 | irrelevant | 0 | 0 | In-vitro enzyme inhibition study reporting IC50 and binding KD values, not pharmacokinetic disposition parameters for pentabromophenol. |
| popPK | Xie_2026 | irrelevant | 0 | 0 | In vitro enzyme inhibition and in silico structure-activity study reporting IC50/KD values, with no pharmacokinetic disposition parameters for pentabromophenol. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpentabromophenol%5D&amp;body=Drug%3A%20pentabromophenol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pentabromophenol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
