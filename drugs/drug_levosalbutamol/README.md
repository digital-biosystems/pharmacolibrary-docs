<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Levosalbutamol&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Levosalbutamol_Jaworowicz2006_nlmixr2lib&quot;,&quot;label&quot;:&quot;Jaworowicz_2006_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_levosalbutamol/Levosalbutamol_Jaworowicz2006_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Levosalbutamol_Walsh2023_reference&quot;,&quot;label&quot;:&quot;Walsh_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_levosalbutamol/Levosalbutamol_Walsh2023_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# Levosalbutamol

- **generic name:** Levosalbutamol
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB13139](https://go.drugbank.com/drugs/DB13139) · **PubChem:** [CID 123600](https://pubchem.ncbi.nlm.nih.gov/compound/123600)
- **molar mass:** 239.3107 g/mol (C13H21NO3) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Levosalbutamol">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| levosalbutamol (R-salbutamol) | parent | 239.311 | C13H21NO3 | DrugBank | [123600](https://pubchem.ncbi.nlm.nih.gov/compound/123600) | Jaworowicz_2006, Marques_2024, Marques_2024_2, Vet_2020, Walsh_2023 |
| salbutamol | metabolite | 239.315 | C13H21NO3 | PubChem | [2083](https://pubchem.ncbi.nlm.nih.gov/compound/2083) | Marques_2024, Marques_2024_2, Walsh_2023 |

## Start here

> **Jaworowicz_2006_nlmixr2lib** — <span class="pk-badge pk-badge--blue">Simulated</span> Adult and pediatric asthma, n = 632. [Run it in the simulator](drugs/drug_levosalbutamol/Levosalbutamol_Jaworowicz2006_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_levosalbutamol/Levosalbutamol_Jaworowicz2006_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Jaworowicz_2006_nlmixr2lib](drugs/drug_levosalbutamol/Levosalbutamol_Jaworowicz2006_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, oral | 5 | Jaworowicz (2006) | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Not simulated" data-sim="no"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Marques_2024_2_reference](drugs/drug_levosalbutamol/Levosalbutamol_Marques2024v2_reference.md) | held back | 2-compartment, oral | 4 | Marques L et al., Toward Personalized Salbutamol Therapy:…, Pharmaceutics (2024) | [10.3390/pharmaceutics16070881](https://doi.org/10.3390/pharmaceutics16070881) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Walsh_2023_reference](drugs/drug_levosalbutamol/Levosalbutamol_Walsh2023_reference.md) | ▶ model + simulator | 2-compartment, oral | 6 | Walsh S et al., Optimising intravenous salbutamol in ch…, Archives of disease in chil… (2023) | [10.1136/archdischild-2022-324008](https://doi.org/10.1136/archdischild-2022-324008) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C6_cl_magnitude failed (ratio None)</sub> | [Marques_2024_reference](drugs/drug_levosalbutamol/Levosalbutamol_Marques2024_reference.md) | — | 2-compartment (no model) | 4 | Marques L et al., Improving Individualized Salbutamol Tre…, Pharmaceutics (2024) | [10.3390/pharmaceutics17010039](https://doi.org/10.3390/pharmaceutics17010039) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_r_enant, peripheral1_r_enant,…</sub> | [Vet_2020_nlmixr2lib](drugs/drug_levosalbutamol/Levosalbutamol_Vet2020_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Vet NJ et al., Population Pharmacokinetics of Intraven…, Clinical pharmacokinetics (2020) | [10.1007/s40262-019-00811-y](https://doi.org/10.1007/s40262-019-00811-y) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=levosalbutamol).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: ADRB2 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 12:38 | 23:41 | 5/0/0 | 0/0/0 | 0/0/0 | 172,073/49,210 | einfracz / kimi-k3.1-pro | 16 | 13/3 | 16/0 | 0 |

## Coverage

- **PubMed hits:** 774 matched, 99 returned
- **screened:** 16  ·  **relevant:** 0
- **records:** 5  ·  extracted 3  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blevosalbutamol%5D&amp;body=Drug%3A%20levosalbutamol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_levosalbutamol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-16 12:21 UTC</sub>
