<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Guvacine&quot;}]"></div>

# Guvacine

- **generic name:** Guvacine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB08848](https://go.drugbank.com/drugs/DB08848) · **PubChem:** [CID 3532](https://pubchem.ncbi.nlm.nih.gov/compound/3532)
- **molar mass:** 127.1412 g/mol (C6H9NO2) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Guvacine">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Rasmussen_2016_taurine_uptake_rate](drugs/drug_guvacine/pd_Rasmussen_2016_taurine_uptake_rate.md) | taurine uptake rate ← guvacine · direct Emax (saturable) effect | — | Rasmussen RN et al., Interaction of GABA-mimetics with the t…, European journal of pharmac… (2016) | [10.1016/j.ejps.2015.11.020](https://doi.org/10.1016/j.ejps.2015.11.020) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [King_1990_3H_GABA_binding](drugs/drug_guvacine/pd_King_1990_3H_GABA_binding.md) | [3H]GABA binding to catfish brain particles ← guvacine · inhibition effect | — | King SM et al., Na(+)- and Cl(-)-dependent [3H]GABA bin…, Biochemistry international (1990) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Ruiz_1994_GABA_uptake](drugs/drug_guvacine/pd_Ruiz_1994_GABA_uptake.md) | mouse retinal GAT-1 induced GABA uptake ← guvacine · inhibition effect | — | Ruiz M et al., Cloning, expression, and localization o…, Investigative ophthalmology… (1994) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 10:46 | 9:54 | 0/0/0 | 3/0/0 | 0/0/0 | 88,343/36,697 | einfracz / kimi-k3.1-pro | 1 | 1/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 22 matched, 22 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Pan_2024.pdf` | Pan M et al., Simultaneous determination of five cons…, Journal of pharmaceutical a… (2024) | popPK | 7 | [10.1016/j.jpba.2024.116158](https://doi.org/10.1016/j.jpba.2024.116158) | [38643703](https://pubmed.ncbi.nlm.nih.gov/38643703) | Rat pharmacokinetic study of guvacine after oral areca nut extract, but no numeric disposition parameter values are provided in the evidence. |
| `Ramanathan_1997.pdf` | Ramanathan VK et al., Na+-dependent gamma-aminobutyric acid (…, Biochimica et biophysica ac… (1997) | pd | 5 | [10.1016/s0005-2736(97)00146-6](https://doi.org/10.1016/s0005-2736(97)00146-6) | [9375816](https://www.ncbi.nlm.nih.gov/pubmed/9375816) | metadata signals extractable PD data (IC50) |
| `Fontana_1997.pdf` | Fontana G et al., Gp120 can revert antagonism at the glyc…, Journal of neuroscience res… (1997) | pd | 4 | [10.1002/(SICI)1097-4547(19970915)49:6&lt;732::AID-JNR7&gt;3.0.CO;2-8](https://doi.org/10.1002/(SICI)1097-4547(19970915)49:6<732::AID-JNR7>3.0.CO;2-8) | [9335260](https://www.ncbi.nlm.nih.gov/pubmed/9335260) | metadata signals extractable PD data (EC50) |
| `Ortiz_1999.pdf` | Ortiz JG et al., Effects of Valeriana officinalis extrac…, Neurochemical research (1999) | pd | 4 | [10.1023/a:1022576405534](https://doi.org/10.1023/a:1022576405534) | [10555777](https://www.ncbi.nlm.nih.gov/pubmed/10555777) | metadata signals extractable PD data (EC50) |
| `Ruiz_1994.pdf` | Ruiz M et al., Cloning, expression, and localization o…, Investigative ophthalmology… (1994) | pd | 4 |  | [7960586](https://www.ncbi.nlm.nih.gov/pubmed/7960586) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-16 10:41 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Balduini_1999 | irrelevant | 0 | 0 | In-vitro receptor binding study of thiocolchicoside in rat membranes; guvacine is only a non-displacing test compound with no PK parameters. |
| popPK | Bungardt_1992 | irrelevant | 0 | 0 | In vitro guinea-pig muscarinic receptor pharmacology study; guvacine appears only within the compound name N-ethyl-guvacine propargyl ester, with no guvacine pharmacokinetic parameters. |
| popPK | Falch_1989 | irrelevant | 0 | 0 | In-vitro GABA uptake inhibition study of guvacine analogues with no pharmacokinetic disposition parameters. |
| popPK | Fontana_1997 | irrelevant | 0 | 0 | In-vitro neuropharmacology study of gp120/NMDA effects on GABA release; guvacine derivative is only a GABA transport inhibitor tool, with no PK parameters. |
| popPK | Franke_2016 | irrelevant | 2 | 0 | Guvacine is measured as a betel biomarker, but no quantitative disposition parameters or compartmental/population-PK model values are reported. |
| popPK | King_1990 | irrelevant | 0 | 0 | In-vitro GABA binding study in catfish brain particles where guvacine is only a test inhibitor, with no guvacine pharmacokinetic parameters. |
| popPK | Myers_2022 | irrelevant | 1 | 0 | This is a review of areca alkaloid metabolism with no original quantitative guvacine PK parameter values provided. |
| popPK | NGoka_1991 | irrelevant | 0 | 0 | In-vitro pharmacophore/structure-activity modeling study of GABA-uptake inhibitors with only an IC50 value, no pharmacokinetic disposition parameters for guvacine. |
| popPK | Ortiz_1999 | irrelevant | 0 | 0 | In vitro study of valerian extract effects on GABA uptake/binding; guvacine is only a pharmacological probe with no PK parameters reported. |
| popPK | Pan_2024 | relevant | 7 | 1 | Rat pharmacokinetic study of guvacine after oral areca nut extract, but no numeric disposition parameter values are provided in the evidence. |
| popPK | Paolillo_2025 | irrelevant | 0 | 0 | In vitro hydrolysis study of arecoline and guvacoline in human liver microsomes/cytosol; guvacine is only a measured metabolite, not the subject drug, and no in vivo PK parameters are reported. |
| popPK | Pavia_1992 | irrelevant | 0 | 0 | Structure-activity study of guvacine derivatives as GABA uptake inhibitors with in vitro IC50 values only; no pharmacokinetic disposition parameters for guvacine. |
| popPK | Ramanathan_1997 | irrelevant | 0 | 0 | no_text gate: only 86 chars of text extracted (&lt; 400) |
| popPK | Rasmussen_2016 | irrelevant | 0 | 0 | In-vitro cell study of guvacine as a taurine-transport inhibitor with only IC50 values, no pharmacokinetic disposition parameters. |
| popPK | Ruiz_1994 | irrelevant | 0 | 0 | In vitro transporter study where guvacine is only an inhibitor with an IC50, not a PK subject. |
| popPK | Sałat_2017 | irrelevant | 1 | 0 | The subject drug is the guvacine derivative DDPM-2571, not guvacine itself, and no quantitative guvacine disposition parameters are provided. |
| popPK | Soudijn_2000 | irrelevant | 0 | 0 | Review of GABA transporter structure and inhibitor SAR with no guvacine pharmacokinetic model or quantitative disposition parameters. |
| popPK | Suñol_2010 | irrelevant | 0 | 0 | In-vitro mouse cerebellar neuronal culture study where guvacine is only used as a GABA transporter inhibitor probe, with no pharmacokinetic disposition parameters reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bguvacine%5D&amp;body=Drug%3A%20guvacine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_guvacine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
