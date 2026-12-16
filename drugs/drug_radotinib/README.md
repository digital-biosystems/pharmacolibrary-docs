<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Radotinib&quot;}]"></div>

# Radotinib

- **generic name:** Radotinib
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12323](https://go.drugbank.com/drugs/DB12323) · **PubChem:** [CID 16063245](https://pubchem.ncbi.nlm.nih.gov/compound/16063245)
- **molar mass:** 530.515 g/mol (C27H21F3N8O) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Radotinib">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| radotinib | parent | 530.515 | C27H21F3N8O | DrugBank | [16063245](https://pubchem.ncbi.nlm.nih.gov/compound/16063245) | Kang_2025, Kang_2026 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: nonlinear topology</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: closed-form curve differs from R (Cmax 18.4%,…</sub> | [Kang_2025_nlmixr2lib](drugs/drug_radotinib/Radotinib_Kang2025_nlmixr2lib.md) | — | nonlinear / manual (no model) | 5 | Kang M et al., Population Pharmacokinetics of Radotini…, Pharmaceuticals (Basel, Swi… (2025) | [10.3390/ph18111705](https://doi.org/10.3390/ph18111705) |
| <span class="pk-rf" hidden data-species="human + animal" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.35).">human + animal</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'V max (pmol/min/…</sub><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [Kang_2026_reference](drugs/drug_radotinib/Radotinib_Kang2026_reference.md) | — | 1-compartment (no model) | 5 | Kang M et al., Physiologically Based Pharmacokinetic M…, Pharmaceutical research (2026) | [10.1007/s11095-026-04179-0](https://doi.org/10.1007/s11095-026-04179-0) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 00:46 | 0:00 | 2/0/0 | 0/0/0 | 0/0/0 | 1,604/94 | einfracz / qwen3.8-27b | 5 | 1/4 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 16 matched, 15 returned
- **screened:** 5  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Lee_2026.pdf` | Lee Y et al., Clinical pharmacokinetic characteristic…, Investigational new drugs (2026) | popPK | 6 | [10.1007/s10637-026-01610-6](https://doi.org/10.1007/s10637-026-01610-6) | [41894126](https://pubmed.ncbi.nlm.nih.gov/41894126) | Human radotinib PK study with numeric half-lives and accumulation/food-effect ratios, but no clearance, volume, or compartmental/population-PK parameter values are provided. |

<sub>queue written 2026-12-16 12:21 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Fowler_2019 | irrelevant | 4 | 3 | Mouse PK table gives radotinib Cmax, AUC and Tmax but no clearance, volume, ka, half-life or compartmental/population-PK model parameters. |
| popPK | Kang_2026_PAGE | irrelevant | 5 | 1 | The paper describes a PBPK model and reports predicted-to-observed ratios (e.g., 1.03, 0.84) and food effect GMRs, but does not provide the actual quantitative disposition parameter values (CL, V, ka) or a population PK estimate. |
| popPK | Lee_2026 | relevant | 6 | 3 | Human radotinib PK study with numeric half-lives and accumulation/food-effect ratios, but no clearance, volume, or compartmental/population-PK parameter values are provided. |
| popPK | Mauro_2025 | irrelevant | 0 | 0 | This is a nilotinib population-PK/bioequivalence study; radotinib is only mentioned in passing as another TKI, and no radotinib PK parameters are reported. |
| popPK | Pushpam_2020 | irrelevant | 1 | 0 | Narrative review of tyrosine kinase inhibitors with no original quantitative radotinib disposition parameter values provided. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bradotinib%5D&amp;body=Drug%3A%20radotinib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_radotinib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-16 12:21 UTC</sub>
