<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Emodepside&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Emodepside_Mencke2023v2_2_5&quot;,&quot;label&quot;:&quot;Mencke_2023_2_2_5&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_emodepside/Emodepside_Mencke2023v2_2_5.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Emodepside_Mencke2023v2_5&quot;,&quot;label&quot;:&quot;Mencke_2023_2_5&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_emodepside/Emodepside_Mencke2023v2_5.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# Emodepside

- **generic name:** Emodepside
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11403](https://go.drugbank.com/drugs/DB11403) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Emodepside">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| emodepside | parent | 1119.41 | C60H90N6O14 | PubChem | [6918632](https://pubchem.ncbi.nlm.nih.gov/compound/6918632) | Assmus_2022, Mencke_2023_2 |

## Start here

> **Mencke_2023_2_2_5** — <span class="pk-badge pk-badge--neutral">Not simulated</span> clinically healthy cats. [Run it in the simulator](drugs/drug_emodepside/Emodepside_Mencke2023v2_2_5.md?tab=Simulation) · [record](drugs/drug_emodepside/Emodepside_Mencke2023v2_2_5.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="cat" data-age="adult" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (cat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cat</span> | [Mencke_2023_2_2_5](drugs/drug_emodepside/Emodepside_Mencke2023v2_2_5.md) | ▶ model + simulator | 1-compartment, IV | 6 | Mencke N et al., Plasma pharmacokinetics of tigolaner, e…, Current research in parasit… (2023) | [10.1016/j.crpvbd.2023.100126](https://doi.org/10.1016/j.crpvbd.2023.100126) |
| <span class="pk-rf" hidden data-species="cat" data-age="adult" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (cat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cat</span> | [↳ 5](drugs/drug_emodepside/Emodepside_Mencke2023v2_5.md) | ▶ model + simulator | 1-compartment, IV | 6 |  |  |
| <span class="pk-rf" hidden data-species="cat" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (cat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cat</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q17 — no SI value to build from</sub> | [↳ 1](drugs/drug_emodepside/Emodepside_Mencke2023v2_1.md) | — | 1-compartment (no model) | 6 |  |  |
| <span class="pk-rf" hidden data-species="cat" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (cat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cat</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'Dose rate mg/kg'…</sub><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [↳ emodepside_i_v_a](drugs/drug_emodepside/Emodepside_Mencke2023v2_emodepside_i_v_a.md) | — | 1-compartment (no model) | 5 |  |  |
| <span class="pk-rf" hidden data-species="cat" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (cat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cat</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'Dose rate mg/kg'…</sub> | [↳ emodepside_topical](drugs/drug_emodepside/Emodepside_Mencke2023v2_emodepside_topical.md) | — | 1-compartment (no model) | 7 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, transit3, transit4</sub> | [Assmus_2022_nlmixr2lib](drugs/drug_emodepside/Emodepside_Assmus2022_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Assmus F et al., Drug development for the treatment of o…, PLoS neglected tropical dis… (2022) | [10.1371/journal.pntd.0010219](https://doi.org/10.1371/journal.pntd.0010219) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_eye_disorder](drugs/drug_emodepside/Emodepside_Assmus2022_nlmixr2lib_eye_disorder.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_nervous_system_disorder](drugs/drug_emodepside/Emodepside_Assmus2022_nlmixr2lib_nervous_system_disorder.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_teae_drug_related](drugs/drug_emodepside/Emodepside_Assmus2022_nlmixr2lib_teae_drug_related.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_teae_interest](drugs/drug_emodepside/Emodepside_Assmus2022_nlmixr2lib_teae_interest.md) | — | nonlinear / manual (no model) | 0 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [McHugh_2025_outward_currents](drugs/drug_emodepside/pd_McHugh_2025_outward_currents.md) | outward currents ← emodepside · direct sigmoid Emax (Hill) effect | — | McHugh M et al., Positive allosteric modulation of emode…, PLoS pathogens (2025) | [10.1371/journal.ppat.1012946](https://doi.org/10.1371/journal.ppat.1012946) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [McHugh_2025_outward_currents_2](drugs/drug_emodepside/pd_McHugh_2025_outward_currents_2.md) | outward currents ← emodepside · direct sigmoid Emax (Hill) effect | — | McHugh M et al., Positive allosteric modulation of emode…, PLoS pathogens (2025) | [10.1371/journal.ppat.1012946](https://doi.org/10.1371/journal.ppat.1012946) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 15:44 | 18:23 | 10/0/0 | 2/0/0 | 0/0/0 | 308,917/93,814 | einfracz / qwen3.8-27b | 10 | 1/9 | 10/0 | 1 |

## Coverage

- **PubMed hits:** 16 matched, 16 returned
- **screened:** 10  ·  **relevant:** 3
- **records:** 10  ·  extracted 2  ·  needs review 8  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Quintana_2025.pdf` | Quintana TA et al., Topical and oral emodepside formulation…, American journal of veterin… (2025) | popPK | 10 | [10.2460/ajvr.25.01.0027](https://doi.org/10.2460/ajvr.25.01.0027) | [40185127](https://pubmed.ncbi.nlm.nih.gov/40185127) | The study reports pharmacokinetic parameters for emodepside in dogs, but specific numeric values (CL, V, t1/2) are not present in the provided text. |

<sub>queue written 2026-12-12 15:34 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Easland_2023 | irrelevant | 0 | 0 | The study is an in vitro pharmacodynamic assay measuring EC50 values for egg hatching inhibition, not a pharmacokinetic study reporting disposition parameters for emodepside. |
| popPK | Kulke_2013 | irrelevant | 0 | 0 | The study reports in vitro efficacy (EC50) against parasites, not pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | McHugh_2025 | irrelevant | 0 | 0 | The paper reports in-vitro electrophysiology and molecular docking data regarding emodepside's mechanism of action on potassium channels, not pharmacokinetic disposition parameters. |
| popPK | Njeshi_2024 | irrelevant | 2 | 0 | This is a mini-review of emodepside's mode of action and toxicity; it summarizes literature but the provided evidence contains no quantitative pharmacokinetic parameter values (CL, V, t1/2, etc.). |
| popPK | Quintana_2025 | relevant | 10 | 2 | The study reports pharmacokinetic parameters for emodepside in dogs, but specific numeric values (CL, V, t1/2) are not present in the provided text. |
| popPK | Schärer_2023 | irrelevant | 0 | 0 | The paper is an in vitro pharmacodynamic study testing the efficacy of anthelminthics (including emodepside) on parasite egg hatching, not a pharmacokinetic study reporting disposition parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bemodepside%5D&amp;body=Drug%3A%20emodepside%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_emodepside%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 15:35 UTC</sub>
