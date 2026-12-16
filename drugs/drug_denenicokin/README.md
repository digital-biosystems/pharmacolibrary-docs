<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Denenicokin&quot;}]"></div>

# Denenicokin

- **generic name:** Denenicokin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12908](https://go.drugbank.com/drugs/DB12908) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Davis_2007_Granzyme_B_mRNA](drugs/drug_denenicokin/pd_Davis_2007_Granzyme_B_mRNA.md) | Granzyme B mRNA in CD8(+) cells ← recombinant human interleukin-21 · stimulation effect | — | Davis ID et al., An open-label, two-arm, phase I trial o…, Clinical cancer research :… (2007) | [10.1158/1078-0432.CCR-07-0410](https://doi.org/10.1158/1078-0432.CCR-07-0410) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Davis_2007_Perforin_mRNA](drugs/drug_denenicokin/pd_Davis_2007_Perforin_mRNA.md) | Perforin mRNA in CD8(+) cells ← recombinant human interleukin-21 · stimulation effect | — | Davis ID et al., An open-label, two-arm, phase I trial o…, Clinical cancer research :… (2007) | [10.1158/1078-0432.CCR-07-0410](https://doi.org/10.1158/1078-0432.CCR-07-0410) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Davis_2007_sCD25](drugs/drug_denenicokin/pd_Davis_2007_sCD25.md) | Soluble CD25 ← recombinant human interleukin-21 · stimulation effect | — | Davis ID et al., An open-label, two-arm, phase I trial o…, Clinical cancer research :… (2007) | [10.1158/1078-0432.CCR-07-0410](https://doi.org/10.1158/1078-0432.CCR-07-0410) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (monkey), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">monkey</span> | [Overgaard_2007_core_body_temperature](drugs/drug_denenicokin/pd_Overgaard_2007_core_body_temperature.md) | core body temperature ← Denenicokin · disease-progression model | — | Overgaard RV et al., PKPD model of interleukin-21 effects on…, Pharmaceutical research (2007) | [10.1007/s11095-006-9143-x](https://doi.org/10.1007/s11095-006-9143-x) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 02:37 | 1:54 | 0/0/0 | 4/0/0 | 0/0/0 | 57,163/3,500 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 12 matched, 12 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Davis_2007 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of interleukin-21 (IL-21), not denenicokin. |
| popPK | Overgaard_2007 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of interleukin-21 in monkeys and does not investigate the pharmacokinetics of denenicokin. |
| popPK | Rasmussen_2010 | irrelevant | 0 | 0 | The study focuses on recombinant human interleukin-21 (rIL-21) in melanoma patients and does not mention denenicokin or report its pharmacokinetic parameters. |
| popPK | Thompson_2008 | irrelevant | 0 | 0 | The study evaluates recombinant interleukin-21 (rIL-21), not denenicokin. |
| popPK | Vugmeyster_2010 | irrelevant | 0 | 0 | The study concerns anti-IL-21R antibodies (Ab-01 and Ab-02), not denenicokin. |
| popPK | Waggie_2012 | irrelevant | 0 | 0 | The paper studies recombinant human interleukin-21 (rIL-21), not denenicokin (anti-CD47 antibody). |
| popPK | Yazdi_2026 | irrelevant | 0 | 0 | The paper describes an in-vitro cytotoxicity study of recombinant Interleukin-21, which is a different drug than denenicokin and does not report pharmacokinetic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdenenicokin%5D&amp;body=Drug%3A%20denenicokin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_denenicokin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
