<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B01A&quot;,&quot;href&quot;:&quot;atc/B01A.md&quot;},{&quot;label&quot;:&quot;bivalirudin&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Bivalirudin_Zhang2012_nlmixr2lib&quot;,&quot;label&quot;:&quot;Zhang_2012_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_bivalirudin/Bivalirudin_Zhang2012_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

# bivalirudin

- **generic name:** bivalirudin
- **ATC codes:** `B01AE06`
- **DrugBank:** [DB00006](https://go.drugbank.com/drugs/DB00006) · **PubChem:** [CID 16129704](https://pubchem.ncbi.nlm.nih.gov/compound/16129704)
- **molar mass:** 2180.2853 g/mol (C98H138N24O33) — DrugBank
- **groups:** approved, investigational

## About

Bivalirudin is a direct thrombin inhibitor used to treat unstable angina. It is given by intravenous injection and can also be administered intracavernously. Bivalirudin is approved for use in the European Union, although one product there has been withdrawn.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q4919218](https://www.wikidata.org/wiki/Q4919218), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| bivalirudin | parent | 2180.29 | C98H138N24O33 | DrugBank | [16129704](https://pubchem.ncbi.nlm.nih.gov/compound/16129704) | Liu_2016_ACoP, Zhang_2012 |

## Start here

> **Zhang_2012_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> Healthy adult volunteers in a phase I study; no anticoagulation indication; placebo-controlled randomisation., n = 36. [Run it in the simulator](drugs/drug_bivalirudin/Bivalirudin_Zhang2012_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_bivalirudin/Bivalirudin_Zhang2012_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Liu_2016_ACoP · CL</text><circle cx="207.2" cy="30.0" r="4" fill="#ef6c00"><title>Liu_2016_ACoP · CL: 11.2 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Zhang_2012 · CL</text><circle cx="290.6" cy="46.0" r="4" fill="#66bb6a"><title>Zhang_2012 · CL: 19.38 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Liu_2016_ACoP · V1</text><circle cx="365.4" cy="30.0" r="4" fill="#ef6c00"><title>Liu_2016_ACoP · V1: 3.17 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Zhang_2012 · V1</text><circle cx="439.4" cy="46.0" r="4" fill="#66bb6a"><title>Zhang_2012 · V1: 5.16 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Zhang_2012_nlmixr2lib](drugs/drug_bivalirudin/Bivalirudin_Zhang2012_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, IV | 4 | Zhang DM et al., Population pharmacokinetics and pharmac…, Acta pharmacologica Sinica (2012) | [10.1038/aps.2012.37](https://doi.org/10.1038/aps.2012.37) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ reference](drugs/drug_bivalirudin/Bivalirudin_Zhang2012_reference.md) | — | 2-compartment (no model) | 4 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite (an abstract prints pa…</sub> | [Liu_2016_ACoP_reference](drugs/drug_bivalirudin/Bivalirudin_Liu2016_reference.md) | — | 2-compartment (no model) | 3 | Wenfang Liu et al., Population Pharmacokinetics and Pharmac… (2016) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Wang_2018_ACoP_3_reference](drugs/drug_bivalirudin/Bivalirudin_Wang2018_reference.md) | — | 1-compartment (no model) | 0 | Kai Wang et al., Population Pharmacokinetics of Bivaliru… (2018) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Liu_2016_ACoP_ACT](drugs/drug_bivalirudin/pd_Liu_2016_ACoP_ACT.md) | activated clotting time ← bivalirudin · direct sigmoid Emax (Hill) effect | — | Wenfang Liu et al., Population Pharmacokinetics and Pharmac… (2016) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Zhang_2012_ACT](drugs/drug_bivalirudin/pd_Zhang_2012_ACT.md) | activated clotting time biomarker turnover ← bivalirudin | — | Zhang DM et al., Population pharmacokinetics and pharmac…, Acta pharmacologica Sinica (2012) | [10.1038/aps.2012.37](https://doi.org/10.1038/aps.2012.37) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=bivalirudin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: F2 (inhibitor), MPO (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 05:09 | 0:30 | 2/2/0 | 2/0/0 | 0/0/0 | 6,443/4,189 | einfracz / qwen3.8-27b | 1 | 0/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 4  ·  extracted 1  ·  needs review 1  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Wang_2018_ACoP_3.pdf` | Kai Wang et al., Population Pharmacokinetics of Bivaliru… (2018) | popPK | 10 |  |  | The paper reports a population PK model for bivalirudin in humans with explicit numeric values for clearance and volume of distribution in the abstract. |

<sub>queue written 2026-12-08 05:09 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Han_2019 | relevant | 10 | 0 | The paper describes a population PK model for bivalirudin (generic CTB-001) in humans, but the specific numeric parameter values (CL, V, etc.) are not present in the provided evidence. |
| popPK | Jatis_2024 | irrelevant | 1 | 0 | The study analyzes the relationship between bivalirudin dose and aPTT response (pharmacodynamics/monitoring) rather than reporting quantitative pharmacokinetic parameters like clearance or volume of distribution. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbivalirudin%5D&amp;body=Drug%3A%20bivalirudin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bivalirudin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 05:09 UTC</sub>
