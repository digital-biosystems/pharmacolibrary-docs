<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Triflumizole&quot;}]"></div>

# Triflumizole

- **generic name:** Triflumizole
- **T3DB:** [T3D4547](http://www.t3db.ca/toxins/T3D4547) · **PubChem:** none

## About

Triflumizole is a conazole fungicide used to control powdery mildew, scab and other diseases on top fruit, grapes and other crops. Its mode of action is systemic with protective and curative action. It is an inhibitor of chitin biosynthesis.

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Health effects:** In human, a neuromuscular impairment and decreased locomotor activity were observed following a single exposure of 100 mg/kg/day. The liver is the primary target organ of triflumizole in the rat, mouse, and dog. …
- **Carcinogenicity:** Not listed by IARC.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4547">T3DB T3D4547</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 68694-11-1 and 99387-89-0</small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span> | [Zhu_2014_malformation](drugs/toxin_triflumizole/pd_Zhu_2014_malformation.md) | malformation ← triflumizole · stimulation effect | — | Zhu B et al., Triazole-induced toxicity in developing…, Environmental science and p… (2014) | [10.1007/s11356-014-3317-6](https://doi.org/10.1007/s11356-014-3317-6) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span> | [Zhu_2014_mortality](drugs/toxin_triflumizole/pd_Zhu_2014_mortality.md) | mortality ← triflumizole · stimulation effect | — | Zhu B et al., Triazole-induced toxicity in developing…, Environmental science and p… (2014) | [10.1007/s11356-014-3317-6](https://doi.org/10.1007/s11356-014-3317-6) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 04:12 | 1:53 | 0/0/0 | 2/0/0 | 0/0/0 | 56,239/6,580 | openai / gpt-6-luna | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bai_2022 | irrelevant | 1 | 0 | Reports toxicity endpoints and biomarkers, but no toxicokinetic parameters for triflumizole. |
| popPK | Huang_2025 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Li_2012 | irrelevant | 1 | 0 | The paper reports adipogenic effects and exposure doses, but no triflumizole toxicokinetic parameters. |
| popPK | Moriwaki_2017 | irrelevant | 1 | 0 | The evidence reports membrane interaction qualitatively, with no numeric toxicokinetic values shown. |
| popPK | Tang_2019 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Zhu_2014 | irrelevant | 0 | 0 | Triflumizole is tested for developmental toxicity, but no toxicokinetic parameters are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btriflumizole%5D&amp;body=Drug%3A%20triflumizole%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_triflumizole%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
