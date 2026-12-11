<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Silibinin&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Silibinin_Grabnar2012_reference&quot;,&quot;label&quot;:&quot;Grabnar_2012_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_silibinin/Silibinin_Grabnar2012_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

# Silibinin

- **generic name:** Silibinin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB09298](https://go.drugbank.com/drugs/DB09298) · **PubChem:** [CID 31553](https://pubchem.ncbi.nlm.nih.gov/compound/31553)
- **molar mass:** 482.441 g/mol (C25H22O10) — DrugBank
- **groups:** investigational

## About

**Description.** Silibinin is the major active constituent of silymarin, a standardized extract of the milk thistle seeds, containing a mixture of flavonolignans consisting of silibinin, isosilibinin, silicristin, silidianin and others. Silibinin is presented as a mixture of two diastereomers, silybin A and silybin B, which are found in an approximately equimolar ratio. Both in vitro and animal research suggest that silibinin has hepatoprotective (antihepatotoxic) properties that protect liver cells against toxins. Silibinin has also demonstrated in vitro anti-cancer effects against human prostate adenocarcinoma cells, estrogen-dependent and -independent human breast carcinoma cells, human ectocervical carcinoma cells, human colon cancer cells, and both small and nonsmall human lung carcinoma cells.

**Indication.** Currently being tested as a treatment of severe intoxications with hepatotoxic substances, such as death cap (Amanita phalloides) poisoning.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB09298">DrugBank DB09298</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| silibinin (silybin) | parent | 482.441 | C25H22O10 | DrugBank | [31553](https://pubchem.ncbi.nlm.nih.gov/compound/31553) | Christodoulou_2014_PAGE, Grabnar_2012_PAGE |
| silybin conjugates | metabolite | — (mass units only) | — | — | — | — |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="mouse" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'CL' 3.34 ml/h/gr…</sub> | [Christodoulou_2014_PAGE_reference](drugs/drug_silibinin/Silibinin_Christodoulou2014_reference.md) | — | 1-compartment (no model) | 1 | Ei.Christodoulou et al., Pharmacokinetics of silibinin in mice t…, PAGE (2014) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="yes"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: T3_output_variable</sub><br><sub>blocking: T3_topology_template</sub> | [Grabnar_2012_PAGE_reference](drugs/drug_silibinin/Silibinin_Grabnar2012_reference.md) | ▶ model + simulator | 1-compartment, oral | 6 | I. Grabnar et al., Enterohepatic Recirculation of Free and…, PAGE (2012) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=silibinin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `SLCO2B1` inhibitor | DrugBank actor |
| metabolism | liver | `SLCO1B1` inhibitor, `SLCO1B3` inhibitor, `SLCO2B1` inhibitor, `UGT1A1` inhibitor | DrugBank actor |
| metabolism | small intestine | `UGT1A1` inhibitor | DrugBank actor |
| excretion | kidney | `SLC22A6` inhibitor/substrate | DrugBank actor |

<sub>Actors without a tissue in the table: ALOX5 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 01:39 | 0:40 | 0/2/0 | 0/0/0 | 0/0/0 | 16,394/5,622 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 137 matched, 56 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 0  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Grabnar_2012_PAGE.pdf` | I. Grabnar et al., Enterohepatic Recirculation of Free and…, PAGE (2012) | popPK | 10 |  |  | The study reports quantitative population pharmacokinetic parameters (clearance, volume, absorption rate) for silybin in humans, with all numeric values explicitly stated in the abstract. |

<sub>queue written 2026-12-08 01:38 UTC</sub>


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsilibinin%5D&amp;body=Drug%3A%20silibinin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_silibinin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 01:38 UTC</sub>
