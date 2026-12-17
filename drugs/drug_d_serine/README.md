<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D-Serine&quot;}]"></div>

# D-Serine

- **generic name:** D-Serine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB03929](https://go.drugbank.com/drugs/DB03929) · **PubChem:** [CID 71077](https://pubchem.ncbi.nlm.nih.gov/compound/71077)
- **molar mass:** 105.0926 g/mol (C3H7NO3) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Serine">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| d_serine (d-serine) | metabolite | 105.093 | C3H7NO3 | DrugBank | [71077](https://pubchem.ncbi.nlm.nih.gov/compound/71077) | Hasegawa_2019 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Hasegawa_2019_reference](drugs/drug_d_serine/DSerine_Hasegawa2019_reference.md) | — | 1-compartment (no model) | 3 | Hasegawa H et al., Pharmacokinetics and toxicokinetics of…, Journal of pharmaceutical a… (2019) | [10.1016/j.jpba.2018.09.026](https://doi.org/10.1016/j.jpba.2018.09.026) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [McNamara_1990_LDH](drugs/drug_d_serine/pd_McNamara_1990_LDH.md) | lactate dehydrogenase (LDH) released ← D-serine · direct sigmoid Emax (Hill) effect | — | McNamara D et al., Dual effect of glycine on NMDA-induced…, The Journal of neuroscience… (1990) | [10.1523/JNEUROSCI.10-12-03970.1990](https://doi.org/10.1523/JNEUROSCI.10-12-03970.1990) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 15:39 | 6:16 | 1/0/0 | 1/0/0 | 0/0/0 | 284,089/12,816 | einfracz / qwen3.8-27b | 9 | 8/1 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 65 matched, 38 returned
- **screened:** 10  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hasegawa_2019.pdf` | Hasegawa H et al., Pharmacokinetics and toxicokinetics of…, Journal of pharmaceutical a… (2019) | popPK | 10 | [10.1016/j.jpba.2018.09.026](https://doi.org/10.1016/j.jpba.2018.09.026) | [30268994](https://pubmed.ncbi.nlm.nih.gov/30268994) | The study reports quantitative pharmacokinetic parameters (clearance, half-life, bioavailability) for d-serine in rats, with values explicitly stated in the abstract. |

<sub>queue written 2026-12-15 15:38 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Anver_2011 | irrelevant | 0 | 0 | The paper is an in-vitro electrophysiology study on gamma oscillations in rat visual cortex slices, not a pharmacokinetic study of D-serine. |
| popPK | Arun_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of antibiotics (ampicillin, sulbactam, ceftazidime, avibactam) against bacteria and does not report pharmacokinetic parameters for d-serine. |
| popPK | Bakker_1991 | irrelevant | 0 | 0 | The study is an in-vitro receptor binding assay measuring EC50 values for D-serine as a glycine site ligand, not a pharmacokinetic study of D-serine disposition. |
| popPK | Billups_2003 | irrelevant | 0 | 0 | The study is a mechanistic electrophysiology investigation of NMDA receptor co-agonist saturation in rat cerebellar slices, not a pharmacokinetic study reporting disposition parameters for d-serine. |
| popPK | Bruno_2017 | irrelevant | 0 | 0 | The paper describes in vitro enzymatic kinetics of serine racemase (the enzyme that produces d-serine) rather than the pharmacokinetic disposition of d-serine itself. |
| popPK | Chen_2010 | irrelevant | 0 | 0 | The study is a mechanistic investigation of NMDA receptor function and substance P release in rat spinal cord slices, not a pharmacokinetic study of d-serine. |
| popPK | Davidson_2009 | irrelevant | 0 | 0 | The study is a gene expression profiling analysis in rats and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for D-serine. |
| popPK | Dimpfel_1995 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of memantine's effects on synaptic transmission, with D-serine used only as a co-administered agonist, and no pharmacokinetic parameters are reported. |
| popPK | Elango_2023 | irrelevant | 0 | 0 | The paper is a narrative review on dietary tolerable upper intake levels (ULs) and safety of amino acids, not a pharmacokinetic study reporting disposition parameters like clearance or volume for d-serine. |
| popPK | Gannon_1977 | irrelevant | 0 | 0 | The paper describes in vitro enzyme kinetics of L-serine dehydratase, not the pharmacokinetics of D-serine. |
| popPK | Gemignani_2000 | irrelevant | 0 | 0 | The study investigates the mechanism of HIV-1 gp120 on NMDA receptors in rat synaptosomes and does not report pharmacokinetic parameters for D-serine. |
| popPK | Harada_2020 | irrelevant | 0 | 0 | The paper describes the development of fluorescent protein indicators for lactate and pyruvate, using D-serine only as a substrate for an enzymatic assay to validate the probe, not as a subject of pharmacokinetic analysis. |
| popPK | Hartley_1990 | irrelevant | 0 | 0 | The study is an in-vitro neurotoxicity assay using D-serine as a co-administered agent to modulate NMDA receptors, not a pharmacokinetic study of D-serine. |
| popPK | Hofmann_1991 | irrelevant | 0 | 0 | The study is an in-vitro neurophysiological investigation of GABA release in chick retinal neurons where D-serine is used as a modulator, not a pharmacokinetic study of D-serine. |
| popPK | Long_1990 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology paper investigating receptor antagonism, and D-serine is used only as a pharmacological tool to reverse NMDA antagonism, not as a subject for PK analysis. |
| popPK | McNamara_1990 | irrelevant | 0 | 0 | The paper is an in-vitro neurotoxicity study examining the role of D-serine as a glycine site agonist on NMDA receptors, not a pharmacokinetic study of D-serine disposition. |
| popPK | Meftah_2021 | irrelevant | 2 | 3 | The paper is a systematic review of safety and efficacy, not an original pharmacokinetic study, and while it cites Cmax and half-life values from a referenced study (Kantrowitz et al.), it does not report original quantitative disposition parameters like clearance or volume. |
| popPK | Naur_2007 | irrelevant | 0 | 0 | The study is a mechanistic investigation of receptor binding and ion channel conductance in vitro/in vivo, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Normand_1971 | irrelevant | 0 | 0 | The study measures lung permeability and transfer constants for D-serine in foetal lambs, not systemic pharmacokinetic parameters (CL, V, ka) for the drug. |
| popPK | Pittaluga_1997 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological assay characterizing the mechanism of action of D-serine at NMDA receptors, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Pook_1993 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of receptor pharmacology in rat spinal cord, not a pharmacokinetic study, and D-serine is used only as a non-agonist control. |
| popPK | Rabe_1990 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of D-serine's effect on NMDA receptors and ethanol inhibition, reporting no pharmacokinetic parameters. |
| popPK | Ritiu_2026 | irrelevant | 0 | 0 | The paper is a review of aztreonam-avibactam pharmacokinetics and clinical efficacy, not a study of d-serine. |
| popPK | Siarey_1991 | irrelevant | 0 | 0 | The study is an in vitro electrophysiological investigation of D-serine's mechanism of action on NMDA receptors, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Singh_2012 | irrelevant | 0 | 0 | The study is an in-vitro analytical method development and mechanistic study of intracellular D-serine concentrations in cell lines, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Skrenkova_2020 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of NMDA receptor mutations and ligand binding (EC50), not a pharmacokinetic study of d-serine disposition. |
| popPK | Soto_2008 | irrelevant | 0 | 0 | The study is a transcriptomic analysis of gene expression changes in rat kidneys following D-serine exposure, reporting no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Steinmetz_2002 | irrelevant | 0 | 0 | The study is an in vitro pharmacological characterization of NMDA receptors using D-serine as a co-agonist, not a pharmacokinetic study of D-serine disposition. |
| popPK | Strick_2011 | irrelevant | 2 | 0 | The study focuses on the pharmacodynamics of DAAO inhibitors and D-serine accumulation as a biomarker, not the quantitative pharmacokinetic disposition parameters (CL, V, etc.) of D-serine itself. |
| popPK | Suárez_2006 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of NMDA receptor modulation by d-serine, not a pharmacokinetic study. |
| popPK | Yoneyama_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the DAAO inhibitor TAK-831, using D-serine only as a pharmacodynamic biomarker, not as the subject drug for PK parameter estimation. |
| popPK | Zhao_2022 | irrelevant | 0 | 0 | The paper describes the synthesis and pharmacological activity of NMDA receptor agonists, with d-serine serving only as a reference ligand, and contains no pharmacokinetic data. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bd_serine%5D&amp;body=Drug%3A%20d_serine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_d_serine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-15 15:38 UTC</sub>
