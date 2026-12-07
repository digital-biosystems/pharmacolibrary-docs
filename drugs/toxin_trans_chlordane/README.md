<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;trans-Chlordane&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;TransChlordane_Lu2011_reference&quot;,&quot;label&quot;:&quot;Lu_2011_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_trans_chlordane/TransChlordane_Lu2011_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# trans-Chlordane

- **generic name:** trans-Chlordane
- **T3DB:** [T3D0064](http://www.t3db.ca/toxins/T3D0064) · **PubChem:** [CID 12303020](https://pubchem.ncbi.nlm.nih.gov/compound/12303020)

## About

Trans-chlordane, also known as gamma-chlordane, is one of two isomers of chlordane. Chlordane is a manufactured chemical that was used as a pesticide in the United States from 1948 to 1988.

- **Category:** Pesticide, Synthetic Toxin
- **Route of exposure:** oral, inhalation
- **Sources and uses:** Chlordane was used as a pesticide.
- **Mechanism of toxicity:** Chlordane is believed to bind irreversibly to DNA, leading to cell death or altered cellular function. It also affects transcription by antagonizing estrogen-related receptors. …
- **Health effects:** Chlordane is a central nervous system stimulant, and can also damage the digestive system and the liver. Large doses have been shown to cause convulsions, respiratory failure, and death. …
- **Lethal dose:** 100 mg/kg for an adult human.
- **Carcinogenicity:** Chlordane is possibly carcinogenic to humans (Group 2B).
- **Minimal risk levels (ATSDR):** Intermediate Inhalation: 0.0002 mg/m3 
Chronic Inhalation: 0.00002 mg/m3 
Acute Oral: 0.001 mg/kg/day 
Intermediate Oral: 0.0006 mg/kg/day 
Chronic Oral: 0.0006 mg/kg/day
- **Acute toxicity:** LD50: 200 mg/kg (Oral, Rat) 
LD50: 343 mg/kg (Intraperitoneal, Rat) 
LD50: 10 mg/kg (Intravenous, Mouse) 
LD50: 780 mg/kg (Dermal, Rat) 
LC50: 100 mg/m3 over 4 hours (Inhalation, Cat)
- **Treatment:** Treatment is symptomatic. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D0064">T3DB T3D0064</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 5103-74-2 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:39069">ChEBI 39069</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| trans_chlordane | metabolite | 409.8 | C10H6Cl8 | PubChem | [12303020](https://pubchem.ncbi.nlm.nih.gov/compound/12303020) | Lu_2011 |

## Start here

> **Lu_2011_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> cockerels (Gallus gallus). [Run it in the simulator](drugs/toxin_trans_chlordane/TransChlordane_Lu2011_reference.md?tab=Simulation) · [record](drugs/toxin_trans_chlordane/TransChlordane_Lu2011_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="bird" data-age="unknown" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (bird), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">bird</span> | [Lu_2011_reference](drugs/toxin_trans_chlordane/TransChlordane_Lu2011_reference.md) | ▶ model + simulator | retention, 1 pool | 1 | Lu Z et al., Accumulation dynamics of chlordanes and…, Environmental science & tec… (2011) | [10.1021/es201629p](https://doi.org/10.1021/es201629p) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Han_2020_type_2_diabetes](drugs/toxin_trans_chlordane/pd_Han_2020_type_2_diabetes.md) | type 2 diabetes ← trans-chlordane · categorical (graded) response model | — | Han X et al., Exposure to organochlorine pesticides a…, Ecotoxicology and environme… (2020) | [10.1016/j.ecoenv.2019.110125](https://doi.org/10.1016/j.ecoenv.2019.110125) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 02:28 | 2:36 | 1/0/0 | 1/0/0 | 0/0/0 | 54,137/11,844 | openai / gpt-6-luna | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 25 matched, 25 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Lu_2011.pdf` | Lu Z et al., Accumulation dynamics of chlordanes and…, Environmental science & tec… (2011) | popPK | 10 | [10.1021/es201629p](https://doi.org/10.1021/es201629p) | [21823571](https://pubmed.ncbi.nlm.nih.gov/21823571) | Cockerels had a reported trans-chlordane half-life of 12.5 h. |
| `Bondy_2005.pdf` | Bondy GS et al., Enantioselective and gender-dependent d…, Journal of toxicology and e… (2005) | popPK | 9 | [10.1080/15287390500226920](https://doi.org/10.1080/15287390500226920) | [16263687](https://pubmed.ncbi.nlm.nih.gov/16263687) | Rat tissue depletion of trans-chlordane is studied, but numeric kinetic values are not provided in the evidence. |
| `Sasaki_1992.pdf` | Sasaki K et al., Disposition of beta-hexachlorocyclohexa…, Archives of environmental c… (1992) | popPK | 9 | [10.1007/BF00213298](https://doi.org/10.1007/BF00213298) | [1372798](https://pubmed.ncbi.nlm.nih.gov/1372798) | Trans-chlordane disposition was studied in monkeys, but no numeric kinetic values are provided. |
| `Singh_2019.pdf` | Singh K et al., Development of Biomonitoring Equivalent…, Regulatory toxicology and p… (2019) | popPK | 8 | [10.1016/j.yrtph.2019.05.015](https://doi.org/10.1016/j.yrtph.2019.05.015) | [31103637](https://pubmed.ncbi.nlm.nih.gov/31103637) | A one-compartment model was used for trans-chlordane, but no numeric parameter values are included in the evidence. |

<sub>queue written 2026-12-06 02:28 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Becker_1997 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Bergkvist_2012 | irrelevant | 1 | 0 | This is a human breast-milk exposure survey with no trans-chlordane kinetic parameters or numeric trans-chlordane values. |
| popPK | Bondy_2005 | relevant | 9 | 1 | Rat tissue depletion of trans-chlordane is studied, but numeric kinetic values are not provided in the evidence. |
| popPK | Hopple_1996 | irrelevant | 1 | 0 | The paper reports plant contaminant concentrations, not trans-chlordane kinetic parameters, and no numeric values are included in the evidence. |
| popPK | Kucklick_2002 | irrelevant | 1 | 0 | The study reports organochlorine concentrations, including summed chlordane, but no trans_chlordane-specific kinetic parameters. |
| popPK | Luzardo_2012 | irrelevant | 0 | 0 | The study measures trans-chlordane in milk for dietary exposure, not toxicokinetic parameters; no numeric values are provided here. |
| popPK | Nakagawa_1999 | irrelevant | 1 | 0 | Trans-chlordane is reported only as a breast-milk concentration, not as a toxicokinetic parameter. |
| PGx | Niimi_2007 | not_relevant | 0 | 0 | The paper examines correlations between organochlorine residue levels, including trans-chlordane, and hepatic CYP mRNA expression; it does not report a gene-related effect on trans-chlordane PK or PD. |
| popPK | Sasaki_1992 | relevant | 9 | 1 | Trans-chlordane disposition was studied in monkeys, but no numeric kinetic values are provided. |
| popPK | Singh_2019 | relevant | 8 | 0 | A one-compartment model was used for trans-chlordane, but no numeric parameter values are included in the evidence. |
| popPK | Wong_2012 | irrelevant | 1 | 0 | This is a soil-fate study, with no trans-chlordane toxicokinetic parameters or readable numeric values reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btrans_chlordane%5D&amp;body=Drug%3A%20trans_chlordane%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_trans_chlordane%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 02:28 UTC</sub>
