<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A16A&quot;,&quot;href&quot;:&quot;atc/A16A.md&quot;},{&quot;label&quot;:&quot;velmanase alfa&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;VelmanaseAlfa_Cella2023_reference&quot;,&quot;label&quot;:&quot;Cella_2023_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_velmanase_alfa/VelmanaseAlfa_Cella2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Cella_2023_PAGE_OGS&quot;,&quot;label&quot;:&quot;Cella_2023_PAGE \u00b7 OGS&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_velmanase_alfa/pd_Cella_2023_PAGE_OGS.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# velmanase alfa

- **generic name:** velmanase alfa
- **ATC codes:** `A16AB15`
- **DrugBank:** [DB12374](https://go.drugbank.com/drugs/DB12374) · **PubChem:** none
- **groups:** approved, investigational

## About

Velmanase alfa is a recombinant enzyme replacement therapy used to treat alpha-mannosidosis. It is administered as an intravenous injection. The medication is authorized for medical use in the European Union and the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q98651803](https://www.wikidata.org/wiki/Q98651803), [Wikipedia](https://en.wikipedia.org/wiki/Velmanase_alfa?oldid=1366409609) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| velmanase_alfa | metabolite | 65.38 | Zn+2 | PubChem | [32051](https://pubchem.ncbi.nlm.nih.gov/compound/32051) | Cella_2023_PAGE |

## Start here

> **Cella_2023_PAGE_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> patients with alpha-mannosidosis. [Run it in the simulator](drugs/drug_velmanase_alfa/VelmanaseAlfa_Cella2023_reference.md?tab=Simulation) · [record](drugs/drug_velmanase_alfa/VelmanaseAlfa_Cella2023_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: T6_deviations</sub> | [Cella_2023_PAGE_reference](drugs/drug_velmanase_alfa/VelmanaseAlfa_Cella2023_reference.md) | ▶ model + simulator | 1-compartment, IV | 2 | Massimo Cella et al., Extrapolating treatment to children les…, PAGE (2023) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Cella_2023_PAGE_OGS](drugs/drug_velmanase_alfa/pd_Cella_2023_PAGE_OGS.md) | serum oligosaccharides ← velmanase_alfa · direct Emax (saturable) effect | ▶ model + simulator | Massimo Cella et al., Extrapolating treatment to children les…, PAGE (2023) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 09:49 | 0:50 | 1/0/0 | 1/0/0 | 0/0/0 | 27,615/6,577 | einfracz / qwen3.8-27b | 0 | 0/1 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Cella_2023_PAGE.pdf` | Massimo Cella et al., Extrapolating treatment to children les…, PAGE (2023) | popPK | 10 |  |  | The paper reports a population PK model for velmanase alfa with specific typical values for clearance and volume of distribution provided in the text. |

<sub>queue written 2026-12-07 09:48 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Blanz_2008 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics and tissue distribution of alpha-mannosidase (rhLAMAN) in mice, not the pharmacokinetics of velmanase alfa. |
| popPK | Damme_2010 | irrelevant | 0 | 0 | This mechanistic mouse study reports no pharmacokinetic disposition parameters or numeric PK values for velmanase_alfa. |
| PD | Damme_2010 | not_relevant | 1 | 0 | The paper qualitatively reports partial correction after recombinant human alpha-mannosidase treatment but provides no numeric dose-, concentration-, or exposure-response relationship or derivable PD parameters for velmanase alfa. |
| popPK | Damme_2015 | irrelevant | 0 | 0 | The study focuses on the therapeutic efficacy of enzyme replacement therapy in a mouse model of alpha-mannosidosis, not on the pharmacokinetic parameters of velmanase_alfa. |
| PD | Damme_2015 | not_relevant | 2 | 0 | The study reports qualitative therapeutic effects and rapid clearance/brain uptake of rhLAMAN in mice, but provides no numeric dose- or concentration-effect relationship or derivable PD parameters. |
| PGx | Damme_2015 | not_relevant | 0 | 0 | The paper studies the efficacy of enzyme replacement therapy in a mouse model and does not report pharmacogenomic effects on PK/PD parameters for velmanase_alfa. |
| popPK | Guffon_2023 | irrelevant | 0 | 0 | The paper is a clinical safety and efficacy study reporting adverse events and clinical outcomes, with no pharmacokinetic parameters or quantitative disposition data for velmanase alfa. |
| popPK | Guffon_2025 | irrelevant | 0 | 0 | The paper reports long-term efficacy and safety outcomes (clinical endpoints) but does not report quantitative pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Harmatz_2018 | irrelevant | 0 | 0 | This efficacy/responder-analysis paper reports no quantitative pharmacokinetic disposition parameters for velmanase alfa. |
| PD | Harmatz_2018 | not_relevant | 2 | 0 | The paper reports a composite clinical responder analysis including pharmacodynamic outcomes, but provides no drug exposure- or dose-response relationship and no numeric PD parameters or effect-versus-concentration curve. |
| popPK | Hennermann_2020 | irrelevant | 0 | 0 | This is a registry protocol with no quantitative pharmacokinetic disposition parameters for velmanase alfa. |
| PD | Hennermann_2020 | not_relevant | 1 | 0 | This is a registry protocol that only mentions pharmacodynamic effectiveness outcomes qualitatively and reports no velmanase alfa exposure/dose-response relationship or numeric PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvelmanase_alfa%5D&amp;body=Drug%3A%20velmanase_alfa%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_velmanase_alfa%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 09:48 UTC</sub>
