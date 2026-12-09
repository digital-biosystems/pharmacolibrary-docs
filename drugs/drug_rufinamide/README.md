<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N03A&quot;,&quot;href&quot;:&quot;atc/N03A.md&quot;},{&quot;label&quot;:&quot;rufinamide&quot;}]"></div>

# rufinamide

- **generic name:** rufinamide
- **ATC codes:** `N03AF03`
- **DrugBank:** [DB06201](https://go.drugbank.com/drugs/DB06201) · **PubChem:** [CID 129228](https://pubchem.ncbi.nlm.nih.gov/compound/129228)
- **molar mass:** 238.1935 g/mol (C10H8F2N4O) — DrugBank
- **groups:** approved

## About

Rufinamide is an anticonvulsant antiepileptic drug used to treat Lennox-Gastaut syndrome and other seizure disorders in combination with other therapies. It is administered orally in tablet or suspension forms and is well absorbed by mouth. It is authorized for use in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q408565](https://www.wikidata.org/wiki/Q408565), [Wikipedia](https://en.wikipedia.org/wiki/Rufinamide?oldid=1370061387) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| rufinamide | parent | 238.194 | C10H8F2N4O | DrugBank | [129228](https://pubchem.ncbi.nlm.nih.gov/compound/129228) | Arzimanoglou_2016 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Arzimanoglou_2016_reference](drugs/drug_rufinamide/Rufinamide_Arzimanoglou2016_reference.md) | — | 1-compartment (no model) | 1 | Arzimanoglou A et al., Safety and pharmacokinetic profile of r…, European journal of paediat… (2016) | [10.1016/j.ejpn.2015.12.015](https://doi.org/10.1016/j.ejpn.2015.12.015) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Pétricoul_2005_PAGE_total_seizure_frequency](drugs/drug_rufinamide/pd_P_tricoul_2005_PAGE_total_seizure_frequency.md) | total seizure frequency ← rufinamide · direct linear effect | — | O. Pétricoul et al., Understanding the variability in clinic…, PAGE (2005) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=rufinamide).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| distribution | blood | `ALB` substrate | DrugBank actor |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `CES1` substrate, `CYP2E1` inhibitor, `CYP3A4` inducer | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inducer | DrugBank actor |

<sub>Actors without a tissue in the table: GRM5 (inhibitor), SCN9A (modulator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 07:32 | 0:10 | 1/0/0 | 1/0/0 | 0/0/0 | 8,580/1,552 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Pétricoul_2005_PAGE.pdf` | O. Pétricoul et al., Understanding the variability in clinic…, PAGE (2005) | popPK | 9 |  |  | The paper describes a population PK/PD model for rufinamide in humans, but the specific numeric parameter values (CL, V, etc.) are not present in the provided evidence. |

<sub>queue written 2026-12-08 07:32 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chuang_2021 | irrelevant | 0 | 0 | The paper is an electrophysiological study on apocynin's effect on ion channels, and rufinamide is only used as a co-administered inhibitor to demonstrate attenuation of current, not as a subject for PK analysis. |
| popPK | Marchand_2005_PAGE | relevant | 9 | 2 | The paper describes a population PK/PD study for rufinamide in humans and confirms a 1-compartment model was used, but the specific numeric parameter values (CL, V, ka, etc.) are not explicitly listed in the provided abstract text, only qualitative descriptions and a PD effect size. |
| popPK | Marchand_2006_PAGE | irrelevant | 2 | 0 | The paper describes a preclinical PKPD modeling strategy in mice using rufinamide as a reference to predict pharmacodynamics for a different "drug X," and it does not report specific quantitative population PK parameters (CL, V, ka) for rufinamide in the provided text. |
| popPK | Marchand_2007_PAGE | relevant | 10 | 0 | The paper describes a pharmacokinetic simulation study for rufinamide in humans, but specific quantitative parameter values (CL, V, etc.) are not explicitly listed in the provided text, only general descriptions of exposure results. |
| popPK | Marchand_2010 | irrelevant | 3 | 0 | The paper is a simulation study based on pre-existing PK parameters, and no specific numeric rufinamide PK parameter values (CL, V, etc.) are present in the provided evidence. |
| popPK | Perucca_2008 | relevant | 8 | 4 | The paper is a clinical pharmacokinetic review that describes rufinamide's PK parameters (half-life, CL/F, Vd/F) and mentions population modeling, but it provides only qualitative ranges or qualitative descriptions rather than a full table of specific quantitative numeric parameter values for direct extraction. |
| popPK | Pétricoul_2005_PAGE | relevant | 9 | 0 | The paper describes a population PK/PD model for rufinamide in humans, but the specific numeric parameter values (CL, V, etc.) are not present in the provided evidence. |
| popPK | Xu_2016 | relevant | 9 | 4 | The study reports quantitative PK parameters for rufinamide, but specific values for clearance (CL), volume (V), and half-life (t1/2) are not explicitly listed in the provided text, only exposure metrics (Cmax, AUC). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brufinamide%5D&amp;body=Drug%3A%20rufinamide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rufinamide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 07:44 UTC</sub>
