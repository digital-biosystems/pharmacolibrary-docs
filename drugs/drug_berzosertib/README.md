<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;berzosertib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Berzosertib_Terranova2021_nlmixr2lib&quot;,&quot;label&quot;:&quot;Terranova_2021_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_berzosertib/Berzosertib_Terranova2021_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

# berzosertib

- **generic name:** berzosertib
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11794](https://go.drugbank.com/drugs/DB11794) · **PubChem:** [CID 59472121](https://pubchem.ncbi.nlm.nih.gov/compound/59472121)
- **molar mass:** 463.56 g/mol (C24H25N5O3S) — DrugBank
- **groups:** investigational

## About

**Description.** Berzosertib (VX-970) has been used in trials studying the treatment of Ovarian Neoplasms, Ovarian Serous Tumor, Adult Solid Neoplasm, Advanced Solid Tumor, and Advanced Solid Neoplasm, among others.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB11794">DrugBank DB11794</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| berzosertib | parent | 463.56 | C24H25N5O3S | DrugBank | [59472121](https://pubchem.ncbi.nlm.nih.gov/compound/59472121) | Redhi_2026, Terranova_2021 |

## Start here

> **Terranova_2021_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> Advanced solid tumors (and DDR-defective lymphoma in Study 002 Part C): NSCLC 20.0%, CRC 18.3%, TNBC 13.8%, SCLC 6.7%, mesothelioma 5.0%, non-TNBC breast 4.6%, ovarian 3.8%, prostate 2.9%, head and neck 0.4%, other 24.6%., n = 240. [Run it in the simulator](drugs/drug_berzosertib/Berzosertib_Terranova2021_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_berzosertib/Berzosertib_Terranova2021_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Terranova_2021_nlmixr2lib](drugs/drug_berzosertib/Berzosertib_Terranova2021_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, IV | 4 | Terranova N et al., Population pharmacokinetics of ATR inhi…, Cancer chemotherapy and pha… (2021) | [10.1007/s00280-020-04184-z](https://doi.org/10.1007/s00280-020-04184-z) |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states parasites</sub> | [Redhi_2026_nlmixr2lib_human](drugs/drug_berzosertib/Berzosertib_Redhi2026_nlmixr2lib_human.md) | — | nonlinear / manual (no model) | 0 | Redhi (2026) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states parasites</sub> | [↳ nlmixr2lib_mouse](drugs/drug_berzosertib/Berzosertib_Redhi2026_nlmixr2lib_mouse.md) | — | nonlinear / manual (no model) | 0 |  |  |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=berzosertib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: ATR (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| not captured | not captured | 3/0/0 | 0/0/0 | 0/0/0 | not captured | not captured | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 10 matched, 7 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 3  ·  extracted 1  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bberzosertib%5D&amp;body=Drug%3A%20berzosertib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_berzosertib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
