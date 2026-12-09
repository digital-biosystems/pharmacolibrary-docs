<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A08A&quot;,&quot;href&quot;:&quot;atc/A08A.md&quot;},{&quot;label&quot;:&quot;bupropion&quot;}]"></div>

# bupropion

- **generic name:** bupropion
- **ATC codes:** `A08AA62`, `N06AX12`, `N06AX62`
- **DrugBank:** [DB01156](https://go.drugbank.com/drugs/DB01156) · **PubChem:** [CID 444](https://pubchem.ncbi.nlm.nih.gov/compound/444)
- **molar mass:** 239.741 g/mol (C13H18ClNO) — DrugBank
- **groups:** approved, investigational

## About

Bupropion is an atypical antidepressant and norepinephrine-dopamine reuptake inhibitor used to treat major depressive disorder and help with smoking cessation. The medication is taken by mouth. It is widely used, including in the United States where it is one of the most commonly prescribed medications.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q834280](https://www.wikidata.org/wiki/Q834280), [Wikipedia](https://en.wikipedia.org/wiki/Bupropion?oldid=1385850194) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| bupropion | parent | 239.741 | C13H18ClNO | DrugBank | [444](https://pubchem.ncbi.nlm.nih.gov/compound/444) | Butz_1981 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="dog" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">dog</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Butz_1981_reference](drugs/drug_bupropion/Bupropion_Butz1981_reference.md) | — | 1-compartment (no model) | 1 | Butz RF et al., Radioimmunoassay and pharmacokinetic pr…, The Journal of pharmacology… (1981) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Zhou_2014_ACoP_2_MADRS](drugs/drug_bupropion/pd_Zhou_2014_ACoP_2_MADRS.md) | Montgomery-A˚ sberg Depression Rating Scale (MADRS) ← none · disease-progression model | — | Diansong Zhou et al., Model Based Meta-analysis of Montgomery… (2014) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=bupropion).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| distribution | blood | `ORM1` target | DrugBank actor |
| metabolism | brain | `CYP2D6` inhibitor | DrugBank actor |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `CYP2B6` substrate, `CYP2C9` substrate, `CYP2D6` inhibitor, `CYP2E1` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `SLC22A2` inhibitor | DrugBank actor |
| — | brain | `SLC6A4` inhibitor | DrugBank actor |
| — | platelet | `SLC6A4` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: CHRNA3 (target), HTR3A (negative modulator), SLC6A2 (inhibitor), SLC6A3 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 19:23 | 0:21 | 1/0/0 | 1/0/0 | 0/0/0 | 5,166/2,309 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 135 matched, 15 returned
- **screened:** 4  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Zhou_2018_PAGE.pdf` | Xuan Zhou et al., Structural and Practical Considerations…, PAGE (2018) | popPK | 6 |  |  | The paper reports a population PK model for bupropion, but the quantitative parameter values (CL, V, ka, etc.) are not listed in the evidence provided; only Cmax proportions and model structure details are available. |

<sub>queue written 2026-12-07 15:53 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Loer_2024_PAGE | irrelevant | 2 | 0 | Bupropion is used only as a perpetrator drug in a CYP2D6 drug-drug interaction network, and no population-PK disposition parameters (CL, V, ka) for bupropion itself are reported. |
| popPK | VandeKreeke_2024_PAGE | irrelevant | 1 | 0 | The paper is a theoretical PBPK simulation using bupropion as a CYP2B6 probe drug, not a study measuring its pharmacokinetic disposition parameters. |
| popPK | Wang_2006 | relevant | 8 | 2 | The study is a population PK analysis in mice involving bupropion, but specific numeric PK parameters (CL, V, ka) for bupropion are not explicitly listed in the provided text, only relative changes in AUC and half-life for other drugs or qualitative statements. |
| popPK | Zhou_2018_PAGE | relevant | 6 | 3 | The paper reports a population PK model for bupropion, but the quantitative parameter values (CL, V, ka, etc.) are not listed in the evidence provided; only Cmax proportions and model structure details are available. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbupropion%5D&amp;body=Drug%3A%20bupropion%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bupropion%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-04 20:20 UTC</sub>
