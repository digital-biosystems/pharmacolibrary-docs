<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Aspartic acid&quot;}]"></div>

# Aspartic acid

- **generic name:** Aspartic acid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB00128](https://go.drugbank.com/drugs/DB00128) · **PubChem:** [CID 5960](https://pubchem.ncbi.nlm.nih.gov/compound/5960)
- **molar mass:** 133.1027 g/mol (C4H7NO4) — DrugBank
- **groups:** approved, investigational, nutraceutical

## About

**Description.** One of the non-essential amino acids commonly occurring in the L-form. It is found in animals and plants, especially in sugar cane and sugar beets. It may be a neurotransmitter.

**Indication.** There is no support for the claim that aspartates are exercise performance enhancers, i.e. ergogenic aids.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB00128">DrugBank DB00128</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Bonanno_1993_Asp](drugs/drug_aspartic_acid/pd_Bonanno_1993_Asp.md) | outflow of Asp ← gamma-aminobutyric acid · direct Emax (saturable) effect | — | Bonanno G et al., Glutamic acid and gamma-aminobutyric ac…, Journal of neurochemistry (1993) | [10.1111/j.1471-4159.1993.tb03558.x](https://doi.org/10.1111/j.1471-4159.1993.tb03558.x) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Hoeben_2026_TVs](drugs/drug_aspartic_acid/pd_Hoeben_2026_TVs.md) | tumor volumes (TVs) ← plasma Asp activity (PAA) · disease-progression model | — | Hoeben E et al., PKPD-Based Translational Modeling of Ca…, European journal of drug me… (2026) | [10.1007/s13318-026-01010-4](https://doi.org/10.1007/s13318-026-01010-4) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=aspartic_acid).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: ACY1 (unknown), ADSS1 (substrate), ADSS2 (unknown), ASNS (substrate), ASPA (unknown), ASPH (unknown), ASRGL1 (unknown), ASS1 (unknown), CAD (substrate), DARS1 (unknown), DARS2 (unknown), GOT1 (unknown), GOT2 (unknown), GRIN1 (target), GRIN2A (target), GRIN2B (target), LYZ (unknown), PAICS (substrate), RNASE1 (unknown), SLC16A10 (inhibitor), SLC1A1 (unknown), SLC25A12 (unknown), SLC25A13 (unknown).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 04:22 | 24:35 | 0/0/0 | 2/0/0 | 0/0/0 | 989,469/45,579 | einfracz / qwen3.8-27b | 15 | 2/12 | 15/0 | 0 |

## Coverage

- **PubMed hits:** 1179 matched, 322 returned
- **screened:** 14  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_28 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Campistron_1982.pdf` | Campistron G et al., Pharmacokinetics of arginine and aspart…, European journal of drug me… (1982) | popPK | 10 | [10.1007/BF03189635](https://doi.org/10.1007/BF03189635) | [7166183](https://pubmed.ncbi.nlm.nih.gov/7166183) | The paper explicitly reports a pharmacokinetic study in rats determining tissue distribution parameters (concentrations, accumulation, protein binding fractions) for aspartic acid following simultaneous administration, with quantitative values (0.1 mmol dose, 15% in liver, 30 min peak) present in the text. |
| `Bonanno_1994.pdf` | Bonanno G et al., Heterocarrier-mediated reciprocal modul…, European journal of pharmac… (1994) | pd | 5 | [10.1016/0014-2999(94)90575-4](https://doi.org/10.1016/0014-2999(94)90575-4) | [7908643](https://www.ncbi.nlm.nih.gov/pubmed/7908643) | metadata signals extractable PD data (EC50) |
| `Dhanwada_1996.pdf` | Dhanwada KR et al., Two mutations of the lutropin/choriogon…, Molecular endocrinology (Ba… (1996) | pd | 5 | [10.1210/mend.10.5.8732685](https://doi.org/10.1210/mend.10.5.8732685) | [8732685](https://www.ncbi.nlm.nih.gov/pubmed/8732685) | metadata signals extractable PD data (EC50) |
| `Lee_2016.pdf` | Lee JW et al., New Glucocyclic RGD Dimers for Positron…, Cancer biotherapy & radioph… (2016) | pd | 5 | [10.1089/cbr.2016.2015](https://doi.org/10.1089/cbr.2016.2015) | [27403677](https://www.ncbi.nlm.nih.gov/pubmed/27403677) | metadata signals extractable PD data (IC50) |
| `Bonanno_1993.pdf` | Bonanno G et al., Glutamic acid and gamma-aminobutyric ac…, Journal of neurochemistry (1993) | pd | 4 | [10.1111/j.1471-4159.1993.tb03558.x](https://doi.org/10.1111/j.1471-4159.1993.tb03558.x) | [8099950](https://www.ncbi.nlm.nih.gov/pubmed/8099950) | metadata signals extractable PD data (EC50) |
| `Cozza_2015.pdf` | Cozza G et al., Design, validation and efficacy of bisu…, The Biochemical journal (2015) | pd | 4 | [10.1042/BJ20141127](https://doi.org/10.1042/BJ20141127) | [26349539](https://www.ncbi.nlm.nih.gov/pubmed/26349539) | metadata signals extractable PD data (IC50) |
| `Dimpfel_1995.pdf` | Dimpfel W, Effects of memantine on synaptic transm…, Arzneimittel-Forschung (1995) | pd | 4 |  | [7893259](https://www.ncbi.nlm.nih.gov/pubmed/7893259) | metadata signals extractable PD data (EC50) |
| `Ebert_1994.pdf` | Ebert B et al., Resolution, absolute stereochemistry, a…, Journal of medicinal chemis… (1994) | pd | 4 | [10.1021/jm00033a003](https://doi.org/10.1021/jm00033a003) | [7512140](https://www.ncbi.nlm.nih.gov/pubmed/7512140) | metadata signals extractable PD data (IC50) |
| `Galietta_1998.pdf` | Galietta LJ et al., An electrogenic amino acid transporter…, The American journal of phy… (1998) | pd | 4 | [10.1152/ajplung.1998.275.5.L917](https://doi.org/10.1152/ajplung.1998.275.5.L917) | [9815109](https://www.ncbi.nlm.nih.gov/pubmed/9815109) | metadata signals extractable PD data (EC50) |
| `Gan_1988.pdf` | Gan ZR et al., Echistatin. A potent platelet aggregati…, The Journal of biological c… (1988) | pd | 4 |  | [3198653](https://www.ncbi.nlm.nih.gov/pubmed/3198653) | metadata signals extractable PD data (IC50) |
| `Glanzer_2016.pdf` | Glanzer JG et al., In silico and in vitro methods to ident…, Bioorganic & medicinal chem… (2016) | pd | 4 | [10.1016/j.bmc.2016.08.065](https://doi.org/10.1016/j.bmc.2016.08.065) | [27642076](https://www.ncbi.nlm.nih.gov/pubmed/27642076) | metadata signals extractable PD data (IC50) |
| `Goudet_2001.pdf` | Goudet C et al., Characterization of two Bunodosoma gran…, British journal of pharmaco… (2001) | pd | 4 | [10.1038/sj.bjp.0704361](https://doi.org/10.1038/sj.bjp.0704361) | [11704639](https://www.ncbi.nlm.nih.gov/pubmed/11704639) | metadata signals extractable PD data (EC50) |
| `Holst_1998.pdf` | Holst B et al., Steric hindrance mutagenesis versus ala…, Molecular pharmacology (1998) | pd | 4 | [10.1124/mol.53.1.166](https://doi.org/10.1124/mol.53.1.166) | [9443945](https://www.ncbi.nlm.nih.gov/pubmed/9443945) | metadata signals extractable PD data (EC50) |
| `Hunter_1994.pdf` | Hunter GK et al., Modulation of crystal formation by bone…, The Biochemical journal (1994) | pd | 4 | [10.1042/bj3000723](https://doi.org/10.1042/bj3000723) | [8010953](https://www.ncbi.nlm.nih.gov/pubmed/8010953) | metadata signals extractable PD data (IC50) |
| `Jankovic_2004.pdf` | Jankovic SM et al., Effect of the exogenous glutamate and t…, Pharmacological research (2004) | pd | 4 | [10.1016/j.phrs.2004.02.011](https://doi.org/10.1016/j.phrs.2004.02.011) | [15458775](https://www.ncbi.nlm.nih.gov/pubmed/15458775) | metadata signals extractable PD data (EC50) |
| `Kamisaki_1993.pdf` | Kamisaki Y et al., Effects of taurine on depolarization-ev…, Brain research (1993) | pd | 4 | [10.1016/0006-8993(93)90318-h](https://doi.org/10.1016/0006-8993(93)90318-h) | [7905350](https://www.ncbi.nlm.nih.gov/pubmed/7905350) | metadata signals extractable PD data (IC50) |
| `Lehmann_1983.pdf` | Lehmann J et al., Quinolinic acid evokes [3H]acetylcholin…, European journal of pharmac… (1983) | pd | 4 | [10.1016/0014-2999(83)90536-8](https://doi.org/10.1016/0014-2999(83)90536-8) | [6141057](https://www.ncbi.nlm.nih.gov/pubmed/6141057) | metadata signals extractable PD data (EC50) |
| `Matthews_1991.pdf` | Matthews JC et al., Stimulation of 22Na+ efflux from rat fo…, Biochemical pharmacology (1991) | pd | 4 | [10.1016/0006-2952(91)90520-f](https://doi.org/10.1016/0006-2952(91)90520-f) | [1681811](https://www.ncbi.nlm.nih.gov/pubmed/1681811) | metadata signals extractable PD data (EC50) |
| `Miletić_2020.pdf` | Miletić D et al., Turkey Tail Medicinal Mushroom, Tramete…, International journal of me… (2020) | pd | 4 | [10.1615/IntJMedMushrooms.2020035877](https://doi.org/10.1615/IntJMedMushrooms.2020035877) | [33389854](https://www.ncbi.nlm.nih.gov/pubmed/33389854) | metadata signals extractable PD data (EC50) |
| `Schofield_2003.pdf` | Schofield CM et al., A highly conserved aspartic acid residu…, The Journal of biological c… (2003) | pd | 4 | [10.1074/jbc.M302416200](https://doi.org/10.1074/jbc.M302416200) | [12826676](https://www.ncbi.nlm.nih.gov/pubmed/12826676) | metadata signals extractable PD data (EC50) |
| `Tapia-Arancibia_1989.pdf` | Tapia-Arancibia L et al., Actions of excitatory amino acids on so…, Journal of neurochemistry (1989) | pd | 4 | [10.1111/j.1471-4159.1989.tb07406.x](https://doi.org/10.1111/j.1471-4159.1989.tb07406.x) | [2570126](https://www.ncbi.nlm.nih.gov/pubmed/2570126) | metadata signals extractable PD data (EC50) |
| `Tsai_1988.pdf` | Tsai C et al., Trans-2-carboxy-3-pyrrolidineacetic aci…, Neuroscience letters (1988) | pd | 4 | [10.1016/0304-3940(88)90606-4](https://doi.org/10.1016/0304-3940(88)90606-4) | [2849073](https://www.ncbi.nlm.nih.gov/pubmed/2849073) | metadata signals extractable PD data (EC50) |
| `Vandenberg_1993.pdf` | Vandenberg RJ et al., The extracellular disulfide loop motif…, Molecular pharmacology (1993) | pd | 4 |  | [8393521](https://www.ncbi.nlm.nih.gov/pubmed/8393521) | metadata signals extractable PD data (EC50) |
| `Wang_1991.pdf` | Wang CD et al., Site-directed mutagenesis of alpha 2A-a…, Molecular pharmacology (1991) | pd | 4 |  | [1678850](https://www.ncbi.nlm.nih.gov/pubmed/1678850) | metadata signals extractable PD data (EC50) |
| `Zhao_2024.pdf` | Zhao S et al., Preparation, characterization and micro…, Journal of food science (2024) | pd | 4 | [10.1111/1750-3841.17160](https://doi.org/10.1111/1750-3841.17160) | [39126687](https://www.ncbi.nlm.nih.gov/pubmed/39126687) | metadata signals extractable PD data (IC50) |
| `Robinson_2017.pdf` | Robinson BL et al., Cyclosporine exacerbates ketamine toxic…, Journal of applied toxicolo… (2017) | pgx | 7 | [10.1002/jat.3488](https://doi.org/10.1002/jat.3488) | [28569378](https://www.ncbi.nlm.nih.gov/pubmed/28569378) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Akao_2012.pdf` | Akao H et al., Genetic variation at the SLCO1B1 gene l…, Atherosclerosis (2012) | pgx | 5 | [10.1016/j.atherosclerosis.2011.09.028](https://doi.org/10.1016/j.atherosclerosis.2011.09.028) | [22189199](https://www.ncbi.nlm.nih.gov/pubmed/22189199) | metadata signals extractable PGX data (SLCO1B1) |
| `Girard-Bock_2016.pdf` | Girard-Bock C et al., A Rare UGT2B7 Variant Creates a Novel N…, Drug metabolism and disposi… (2016) | pgx | 5 | [10.1124/dmd.116.071860](https://doi.org/10.1124/dmd.116.071860) | [27612916](https://www.ncbi.nlm.nih.gov/pubmed/27612916) | metadata signals extractable PGX data (UGT2B7) |

<sub>queue written 2026-12-12 04:20 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahmadian_1997 | irrelevant | 0 | 0 | The paper reports pharmacological activity (EC50/IC50) of a glutamate receptor agonist in vitro, not pharmacokinetic disposition parameters for aspartic acid. |
| popPK | Akaike_1997 | irrelevant | 0 | 0 | The study is an electrophysiological investigation of glutamate receptor channels in rat neurons and does not report any population pharmacokinetic parameters for aspartic acid. |
| PGx | Akao_2012 | not_relevant | 2 | 0 | The paper reports a pharmacogenomic effect on pravastatin, not aspartic_acid. |
| popPK | Amin_2022 | irrelevant | 0 | 0 | The study investigates liposome targeting mechanisms using RGD and TAT peptides, not the pharmacokinetics of aspartic acid. |
| PGx | Angelovici_2011 | not_relevant | 0 | 0 | The paper focuses on plant metabolism (Arabidopsis lysine and TCA cycle) and has no relation to human pharmacogenomics or the drug aspartic acid. |
| PGx | Aninagyei_2020 | not_relevant | 1 | 2 | The study focuses on the drug Artemether-Lumefantrine, not aspartic acid, and assesses parasite clearance rather than host pharmacokinetic parameters of the query molecule. |
| popPK | Anver_2011 | irrelevant | 0 | 0 | The paper is an in vitro electrophysiology study on rat visual cortex focusing on NMDA receptor antagonists (ketamine, PCP) and gamma oscillations, containing no pharmacokinetic data for aspartic acid. |
| popPK | Anwar_2025 | irrelevant | 0 | 0 | The paper describes a novel DHODH inhibitor (NK-A 17E-233I) and its mechanism/cytotoxicity, not the pharmacokinetics of aspartic acid. |
| popPK | Armada-Moreira_2020 | irrelevant | 0 | 0 | The paper is a review of excitotoxicity and neurodegenerative disease mechanisms, containing no pharmacokinetic data for aspartic acid. |
| PGx | Ash_2004 | not_relevant | 0 | 0 | The paper describes the structural and functional properties of arginase enzymes and their inhibitors, with no focus on pharmacogenomic effects on the PK/PD of aspartic acid. |
| PGx | Ballas_2015 | not_relevant | 0 | 0 | The paper discusses pharmacogenomics of opioids, not aspartic acid. |
| popPK | Bang-Andersen_1997 | irrelevant | 0 | 0 | The study focuses on the synthesis and pharmacological activity (receptor binding and electrophysiology) of AMPA receptor agonists, not the pharmacokinetics (disposition parameters) of aspartic acid. |
| popPK | Bednarczyk-Cwynar_2026 | irrelevant | 0 | 0 | The study focuses on oleanolic acid derivatives and their ADMETox/cytotoxicity profiles, not the pharmacokinetics of aspartic acid. |
| popPK | Bibi_2025 | irrelevant | 0 | 0 | The paper studies a boron neutron capture therapy peptide and its radiolabeled counterpart in mice, not aspartic acid. |
| popPK | Bleshøy_2026 | irrelevant | 0 | 0 | The study investigates the intracellular trafficking and diffusion of insulin analogs (insulin aspart) in live cells, not the pharmacokinetic parameters of the amino acid aspartic acid. |
| popPK | Bogliolo_1986 | irrelevant | 0 | 0 | The paper studies a doxorubicin conjugate linked to poly-L-aspartic acid, not the pharmacokinetics of aspartic acid itself, and contains no PK parameters. |
| popPK | Bonanno_1993 | irrelevant | 0 | 0 | The study investigates neurochemical release mechanisms of aspartic acid in rat synaptosomes, not pharmacokinetic disposition parameters (CL, V, ka). |
| popPK | Bonanno_1994 | irrelevant | 0 | 0 | This is an in-vitro neuropharmacology study using aspartic acid as a tracer for neurotransmitter release, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Bruce_2014 | not_relevant | 0 | 0 | The paper discusses heme binding and cell survival mechanisms in HeLa cells, but does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of aspartic acid. |
| popPK | Campistron_1982_2 | irrelevant | 0 | 0 | no_text gate: only 105 chars of text extracted (&lt; 400) |
| popPK | Campistron_1983 | irrelevant | 2 | 0 | The study focuses on metabolic effects and amino acid levels rather than reporting quantitative pharmacokinetic parameters (CL, V, t1/2) for aspartic acid. |
| popPK | Cao_2011 | irrelevant | 0 | 0 | The study investigates the neurotoxic mechanisms of pyrethroid insecticides on calcium channels in mouse neurons, with no pharmacokinetic data for aspartic acid. |
| popPK | Cao_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of paclitaxel (PTX), and aspartic acid is only mentioned as a component of the polymer stabilizer, not as the subject drug for PK analysis. |
| popPK | Carter_1995 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics and receptor binding of the drug BIII 277 CL, with no population pharmacokinetic data for aspartic acid. |
| PGx | Castro-Torres_2019 | not_relevant | 0 | 0 | The paper describes structural biology of a plant enzyme (TPI) involving aspartic acid residues, not the pharmacokinetics or pharmacodynamics of a drug named aspartic acid in humans. |
| popPK | Cervetto_2023 | irrelevant | 0 | 0 | The study is an in vitro developmental neurotoxicity assay measuring neurotransmitter (glutamate) release, not a pharmacokinetic study of aspartic acid. |
| popPK | Chan_1988 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of uridine, not aspartic acid; aspartic acid is only mentioned in the context of the drug N-phosphonacetyl-L-aspartic acid (PALA). |
| popPK | Chen_2005 | irrelevant | 0 | 0 | The paper focuses on the imaging properties of a radiolabeled RGD peptide tracer for lung cancer in mice, not the pharmacokinetics of the amino acid aspartic acid itself. |
| PGx | Chen_2008 | not_relevant | 0 | 0 | The paper studies the metabolism of NNAL (a tobacco nitrosamine), not the drug aspartic acid; the mention of "aspartic acid" refers to an amino acid residue in the UGT2B10 protein sequence, not a pharmacokinetic parameter. |
| popPK | Chen_2009 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of nanoparticle conjugates for tumor imaging, not the disposition of aspartic acid itself, which is merely a component of a targeting peptide. |
| PGx | Chen_2021 | not_relevant | 0 | 0 | The paper is a review of lncRNAs as drug targets and biomarkers, containing no pharmacogenomic data for aspartic acid. |
| PGx | Chen_2023 | not_relevant | 0 | 0 | The paper describes the use of aspartic acid as a chemical crosslinker in tissue engineering, not as a drug being studied for pharmacogenomic effects on PK/PD parameters. |
| popPK | Chen_2023_2 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of flurbiprofen axetil (a NSAID) in rats, not aspartic acid (which appears only as part of a targeting peptide name). |
| popPK | Chen_2024 | irrelevant | 0 | 0 | The paper investigates antibody polyreactivity and has no content related to the pharmacokinetics of aspartic acid. |
| popPK | Cheng_2026 | irrelevant | 0 | 0 | The paper is a review focused on paclitaxel nanomedicines and does not involve the drug aspartic acid or report any pharmacokinetic parameters for it. |
| PGx | Chowdhury_2012 | not_relevant | 0 | 0 | The study investigates associations between maternal genotypes and metabolites in congenital heart defect risk and does not involve the pharmacokinetics or pharmacodynamics of aspartic acid as a drug. |
| popPK | Christensen_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of methotrexate and the impact of hypoalbuminemia caused by asparaginase therapy, not the PK of aspartic acid. |
| popPK | Codocedo_2013 | irrelevant | 0 | 0 | The paper studies nitric oxide production in rat hippocampal neurons via ATP and purinergic receptors, not the pharmacokinetics of aspartic acid. |
| popPK | Cui_2024 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of a nanoparticle drug (H-dots), not the amino acid aspartic acid as a subject drug. |
| popPK | Dadachova_2010 | irrelevant | 0 | 0 | The paper is a review of radiolabeled peptides for cancer therapy and does not provide pharmacokinetic parameters for aspartic acid. |
| popPK | Dam_2025 | irrelevant | 0 | 0 | The paper concerns the pharmacokinetics of peg-asparaginase (an enzyme) in ALL patients, not the pharmacokinetics of the amino acid aspartic acid. |
| PGx | Davis_2025 | not_relevant | 0 | 0 | The paper discusses codon bias in aspartic acid codons and their effect on protein expression in transcription factors, not the pharmacokinetics or pharmacodynamics of aspartic acid as a drug. |
| popPK | Deng_2026 | irrelevant | 0 | 0 | The paper focuses on a liver module for leukemia modeling and hepatotoxicity, containing no pharmacokinetic data or parameters for aspartic acid. |
| popPK | Dhanwada_1996 | irrelevant | 0 | 0 | The paper studies the lutropin/choriogonadotropin receptor in rat cells, not the pharmacokinetics of the amino acid aspartic acid. |
| popPK | Diamond_2026 | irrelevant | 0 | 0 | The study focuses on ribosomal translation inhibitors for cancer therapy in mice and does not report pharmacokinetic parameters for aspartic acid. |
| popPK | Dimpfel_1995 | irrelevant | 0 | 0 | The paper describes an in vitro electrophysiological study of memantine, not a pharmacokinetic study of aspartic acid. |
| popPK | Ding_2006 | irrelevant | 0 | 0 | The paper is a pharmacological study on P2Y12 receptor activity and agonists/antagonists, not a pharmacokinetic study of aspartic acid. |
| popPK | Drickamer_1992 | irrelevant | 0 | 0 | The paper describes a structural biology and protein engineering study on lectin carbohydrate recognition, not a pharmacokinetic study of aspartic acid as a drug. |
| popPK | Du_2009 | irrelevant | 0 | 0 | The paper investigates the molecular mechanism of ApoE4 and IDE expression in neurons and does not contain pharmacokinetic data for aspartic acid. |
| popPK | Du_2022 | irrelevant | 0 | 0 | Aspartic acid is a neurotransmitter measured for pharmacodynamic effects, not the subject drug of the pharmacokinetic study (which focuses on ARSC components). |
| popPK | Dutcher_2023 | irrelevant | 0 | 0 | The paper describes cell encapsulation in hydrogels modified with the RGD peptide (containing aspartic acid) and does not report pharmacokinetic parameters for aspartic acid as a drug. |
| popPK | Ebert_1994 | irrelevant | 0 | 0 | The paper studies a synthetic AMPA receptor agonist (APPA), not aspartic acid, and reports pharmacodynamic/receptor binding data rather than pharmacokinetic disposition parameters. |
| PGx | El-Aliani_2017 | not_relevant | 0 | 0 | The paper analyzes natural genetic variants in the HPV viral L1 protein, not human pharmacogenomics or the pharmacokinetics/pharmacodynamics of aspartic acid. |
| popPK | El-Shanshoury_2025 | irrelevant | 0 | 0 | The paper characterizes the enzyme L-asparaginase and its activity on L-asparagine/L-aspartic acid in vitro, but it is not a pharmacokinetic study of aspartic acid. |
| PGx | Ellis_1995 | not_relevant | 0 | 0 | The paper discusses the enzymatic function of a specific amino acid (aspartic acid 301) in CYP2D6, not pharmacogenomic effects of a human gene variant on the PK/PD of aspartic acid. |
| popPK | Falch_1998 | irrelevant | 0 | 0 | The paper reports the synthesis and pharmacological receptor activity (IC50/EC50) of AMPA receptor agonists, not the pharmacokinetic disposition parameters of aspartic acid. |
| popPK | Fani_2012 | irrelevant | 0 | 0 | The paper is a review on radiolabelled peptides for nuclear medicine and does not report population pharmacokinetic parameters for aspartic acid as a subject drug. |
| popPK | Feng_2017 | irrelevant | 0 | 0 | The paper focuses on conjugated polymer nanoparticles for cancer imaging, and "aspartic acid" is only mentioned as part of the cRGD peptide ligand structure, not as a subject drug for pharmacokinetic analysis. |
| popPK | Feng_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Chinese herbal medicine components (anthraquinones) and metabolomics, where aspartic acid is only mentioned as a metabolite involved in liver protection mechanisms, not as a drug with modeled PK parameters. |
| popPK | Ferkany_1983 | irrelevant | 0 | 0 | The study is an in-vitro receptor binding assay for an NMDA antagonist in rat brain, not a pharmacokinetic study of aspartic acid. |
| popPK | Fischer_2002 | irrelevant | 0 | 0 | The study investigates AMPA receptor-mediated calcium influx in rat neurons and does not report pharmacokinetic parameters for aspartic acid. |
| popPK | Fitzgerald_2012 | irrelevant | 0 | 0 | The paper is a neuropharmacology study focusing on NMDA receptor sensitivity in rat dopamine neurons and does not report pharmacokinetic parameters for aspartic acid. |
| popPK | Galietta_1998 | irrelevant | 0 | 0 | no_text gate: only 106 chars of text extracted (&lt; 400) |
| popPK | Gao_2013 | irrelevant | 0 | 0 | The study focuses on the biodistribution of nanoparticle formulations (micelles) rather than the pharmacokinetics of aspartic acid as a drug subject. |
| popPK | Gaonkar_2016 | irrelevant | 0 | 0 | The paper studies radiolabeled triazolyl peptides for tumor diagnosis, not the pharmacokinetics of aspartic acid as a drug. |
| popPK | Garg_2008 | irrelevant | 0 | 0 | The study focuses on neuroprotective immunity and the role of T cells in clearing glutamate, using aspartic acid as a component of a specific inhibitor (l-aspartic acid beta-hydroxamate) rather than studying the pharmacokinetics of aspartic acid itself. |
| PGx | Garred_1992 | not_relevant | 0 | 0 | The paper describes a genetic variant affecting mannan binding protein (MBP) levels, which is a host biomarker, not a pharmacokinetic or pharmacodynamic parameter of the drug aspartic acid. |
| PGx | Gaudet_2000 | not_relevant | 0 | 0 | The paper discusses a genetic variant in the Glycerol Kinase gene and its effect on glycerol levels and glucose metabolism, not the pharmacokinetics or pharmacodynamics of a drug named 'aspartic_acid'. |
| PGx | Gericke_2017 | not_relevant | 0 | 0 | The paper investigates structure-function relationships of the sucrase-isomaltase enzyme, not the pharmacokinetics or pharmacodynamics of aspartic acid. |
| PGx | Girard-Bock_2016 | not_relevant | 0 | 0 | The paper discusses a variant in UGT2B7 and its effect on enzyme activity, but does not report any pharmacokinetic or pharmacodynamic changes for the drug aspartic acid. |
| popPK | Gomi_2017 | irrelevant | 0 | 0 | The paper describes an immunology study on adenoviral vectors and Pseudomonas aeruginosa infection, not a pharmacokinetic study of the drug aspartic acid. |
| popPK | Goudet_2001 | irrelevant | 0 | 0 | The paper studies sodium channel toxins and mentions "aspartic acid" only as an amino acid residue within the protein sequence, not as a pharmacokinetic subject. |
| popPK | Gupta_2020 | irrelevant | 0 | 0 | The paper focuses on the computational discovery of HDAC inhibitors for Alzheimer's disease and does not report pharmacokinetic parameters for aspartic acid. |
| PGx | Hajipour_2021 | not_relevant | 0 | 0 | The paper describes a drug delivery system using an RGD peptide (arginyl-glycyl-aspartic acid) and galangin, focusing on cellular uptake and cytotoxicity in cancer cells, but does not report a pharmacogenomic effect on the PK or PD parameters of aspartic acid itself. |
| popPK | Harris_2010 | irrelevant | 0 | 0 | The paper is a genetic study on cryptorchidism in mice involving the RXFP2 receptor, not a pharmacokinetic study of aspartic acid as a drug. |
| popPK | He_2023 | irrelevant | 0 | 0 | The study focuses on the neuroprotective properties of talniflumate targeting NMDA receptors and does not report pharmacokinetic parameters for aspartic acid. |
| PGx | Hensel_2007 | not_relevant | 0 | 0 | The paper studies the cellular effects of herbal compounds on human cells (liver, keratinocytes, H. pylori adhesion) and does not report pharmacokinetic or pharmacodynamic parameters of aspartic acid nor any gene-variant dependent effects. |
| popPK | Hiroyama_2020 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of the PET tracer 18F-FPP-RGD2, not the drug aspartic acid. |
| popPK | Hiroyama_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the PET tracer 18F-FPP-RGD2 in a rat model, not the drug aspartic acid. |
| popPK | Hjelle_1992 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of phenylalanine and tyrosine derived from aspartame metabolism, not the pharmacokinetic parameters of aspartic acid itself. |
| popPK | Hoeben_2026 | irrelevant | 0 | 0 | The paper models the PK/PD of the drug Calaspargase Pegol, not the PK of aspartic acid. |
| popPK | Holst_1998 | irrelevant | 0 | 0 | The paper describes a steric hindrance mutagenesis study on the NK1 receptor and does not contain any pharmacokinetic data for aspartic acid. |
| PGx | Horvath_2019 | not_relevant | 0 | 0 | The paper describes a bioanalytical method for measuring aspartic acid levels after asparaginase administration in mice, but does not investigate gene variants or pharmacogenomic effects. |
| PGx | Hu_2021 | not_relevant | 0 | 0 | The paper analyzes gene variants affecting amino acid levels in rice plants, not pharmacokinetic or pharmacodynamic effects of a drug in humans. |
| popPK | Hye_2014 | irrelevant | 0 | 0 | The study focuses on the antihypertensive effects of EET analogues containing an aspartic acid moiety, not the pharmacokinetics of aspartic acid itself as a subject drug. |
| popPK | Inan_2026 | irrelevant | 0 | 0 | The paper is an in-silico study on Sorafenib derivatives for VEGFR2 and does not investigate the pharmacokinetics of aspartic acid. |
| popPK | Jackson_2025 | irrelevant | 0 | 0 | The study investigates the tumor targeting of functionalized nanoparticles in mice, not the pharmacokinetics of aspartic acid. |
| popPK | Jacobson_2011 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 89Zr-labeled RGD peptides (where aspartic acid is a peptide component), not the pharmacokinetics of aspartic acid itself as a drug. |
| popPK | Jankovic_2004 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of glutamate and NMDA on rat ileum contractions, which is a pharmacodynamic/mechanistic study with no pharmacokinetic parameters for aspartic acid. |
| popPK | Jiang_2000 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of transport selectivity, explicitly stating that L-aspartic acid did not stimulate the transport system, and it reports no population pharmacokinetic parameters (CL, V, etc.) for aspartic acid. |
| popPK | Jiang_2023 | irrelevant | 0 | 0 | The paper describes an LC-MS/MS method for quantifying the process impurity Pepstatin A, not the pharmacokinetics of aspartic acid. |
| popPK | Johansen_1994 | irrelevant | 0 | 0 | The paper describes the synthesis and receptor binding/pharmacological activity of NMDA receptor ligands (analogues of glutamate/amino acids), not the pharmacokinetics of aspartic acid. |
| popPK | Johansen_1997 | irrelevant | 0 | 0 | The paper describes receptor binding and pharmacology of AMPA receptor agonists, not the pharmacokinetics of aspartic acid. |
| popPK | Johansen_1998 | irrelevant | 0 | 0 | The paper studies the pharmacology and stereochemistry of an excitatory amino acid receptor ligand (Bu-HIBO), not the population pharmacokinetics of aspartic acid. |
| popPK | Johansen_2002 | irrelevant | 0 | 0 | The study focuses on the synthesis and enantio-pharmacology of TDPA at glutamate receptors, with aspartic acid used only as a radiolabeled probe in binding assays, and contains no pharmacokinetic data. |
| PGx | Jonsson-Schmunk_2016 | not_relevant | 0 | 0 | The paper discusses CYP3A4 regulation by viral integrin receptors, not a pharmacogenomic effect on the PK/PD of the drug aspartic acid. |
| PGx | Kakunaga_1984 | not_relevant | 0 | 0 | The paper discusses a mutation in the beta-actin gene in a cell line and mentions an amino acid substitution with aspartic acid, but it does not investigate the pharmacokinetics or pharmacodynamics of the drug "aspartic acid" (which is an amino acid, not typically a small molecule drug in this context) or any other drug in relation to this genetic variant. |
| popPK | Kang_2022 | irrelevant | 0 | 0 | The study focuses on the colon-targeted prodrug trans-cinnamic acid (tCA) and its conjugates with aspartic acid; aspartic acid is a structural component, not the subject drug for PK parameter extraction. |
| popPK | Kawasaki_1976 | irrelevant | 0 | 0 | The paper is a structural biochemistry study of glycopeptides and does not report any pharmacokinetic parameters for aspartic acid. |
| PGx | Kawasaki_1976 | not_relevant | 0 | 0 | The paper describes the carbohydrate structure of glycopeptides on a liver membrane protein and mentions aspartic acid as a structural component, not as a drug or a target of pharmacogenomic analysis. |
| popPK | Khandwal_2026 | irrelevant | 0 | 0 | The paper is a comparative metabolite profiling and antiproliferative study of seaweed extracts, with aspartic acid mentioned only as a nutrient component, not as a subject of pharmacokinetic analysis. |
| popPK | Kloos_2021 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for PEGasparaginase, not aspartic acid. |
| popPK | Kodavanti_1993 | irrelevant | 0 | 0 | The study focuses on the neurotoxic effects of N-methyl-D-aspartic acid (NMDA), not the pharmacokinetics of aspartic acid, and contains no PK parameters (CL, V, etc.). |
| popPK | Komoto_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and therapeutic efficacy of a polymeric conjugate of deferoxamine (DFO) and PEG-PAsp, not on aspartic acid as a subject drug. |
| popPK | Koush_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of indomethacin in mice, not aspartic acid. |
| popPK | Kratter_2016 | irrelevant | 0 | 0 | The study investigates the role of a serine to aspartic acid mutation in huntingtin protein structure and toxicity in mice, not the pharmacokinetics of the amino acid aspartic acid as a drug. |
| popPK | Kroslak_2007 | irrelevant | 0 | 0 | The paper investigates mu-opioid receptor pharmacology and polymorphisms, not the pharmacokinetics of aspartic acid. |
| popPK | Kumar_2026 | irrelevant | 0 | 0 | The paper describes a proteomic study of tau protein biomarkers in neurodegenerative diseases and contains no pharmacokinetic data for aspartic acid. |
| PGx | Kumar_2026_2 | not_relevant | 0 | 0 | The paper reviews the properties of recombinant L-ASNase enzymes used as a drug to metabolize asparagine, and does not address the pharmacokinetics or pharmacodynamics of aspartic acid as a drug. |
| popPK | Lanvers-Kaminsky_2018 | irrelevant | 0 | 0 | The study is a method comparison for asparaginase activity monitoring, not a pharmacokinetic study of aspartic acid, and no PK parameters for aspartic acid are reported. |
| popPK | Lanza_2000 | irrelevant | 0 | 0 | The paper studies GABA release mechanisms in rat brain tissue and does not report pharmacokinetic parameters for aspartic acid. |
| popPK | Lehmann_1983 | irrelevant | 0 | 0 | The study is an in-vitro neuropharmacological investigation of quinolinic acid's effect on acetylcholine release, with no population pharmacokinetic modeling or quantitative disposition parameters for aspartic acid. |
| popPK | Lestini_2002 | irrelevant | 0 | 0 | The study focuses on liposome drug delivery and surface modification using RGD peptides, not the pharmacokinetics of aspartic acid as a subject drug. |
| PGx | Lewis_2022 | not_relevant | 0 | 0 | The paper is a metabolomics study of COVID-19 patients and does not report any pharmacogenomic effect on pharmacokinetics or pharmacodynamics of aspartic acid (which is not a drug in this context). |
| PGx | Li_2007 | not_relevant | 0 | 0 | The paper studies the role of amino acid residues (aspartic acid) in enzyme catalysis, not pharmacogenomic effects on aspartic acid pharmacokinetics. |
| popPK | Li_2007_2 | irrelevant | 0 | 0 | The paper is a study of the evolution and structure of drug-metabolizing enzymes (UGTs), with no pharmacokinetic data for aspartic acid. |
| PGx | Li_2024 | not_relevant | 0 | 0 | The paper reports effects on MAOA gene expression and enzyme activity, not pharmacokinetic or pharmacodynamic parameters for the drug aspartic acid. |
| popPK | Li_2024_2 | irrelevant | 0 | 0 | The study focuses on a radiolabeled PSMA tracer (a tumor imaging agent), not the pharmacokinetic disposition of L-aspartic acid as a therapeutic drug. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The study focuses on the drug Leonurine (SCM-198) and its mechanism in Type 1 Diabetes, with no mention of aspartic acid as a subject drug or its pharmacokinetic parameters. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The study is an in-vitro toxicology and molecular docking investigation of aspartame (not aspartic acid) in microglial cells, reporting no pharmacokinetic parameters. |
| popPK | Li_2026_2 | irrelevant | 0 | 0 | The paper investigates the toxicological mechanisms of cypermethrin and does not contain pharmacokinetic data for aspartic acid. |
| PGx | Liao_2017 | not_relevant | 0 | 0 | The paper investigates the metabolic role of glutamine and asparaginase in cancer stem cells, not a pharmacogenomic effect of a gene variant on the PK/PD of a drug named "aspartic_acid". |
| PGx | Linskens_1973 | not_relevant | 0 | 0 | The paper reports on maize plant biochemistry and pollen genetics, not human pharmacokinetics or pharmacodynamics. |
| PGx | Lissens_1996 | not_relevant | 0 | 0 | The paper reports a genetic mutation causing a lysosomal enzyme deficiency (metachromatic leukodystrophy) and affects protein function, not the pharmacokinetics or pharmacodynamics of aspartic acid. |
| popPK | Littman_1995 | irrelevant | 0 | 0 | The paper studies the effects of quisqualic acid analogs on glutamate receptors in rat hippocampus; aspartic acid is mentioned only as a general agonist, not as a subject for pharmacokinetic parameter estimation. |
| popPK | Liu_2011 | irrelevant | 0 | 0 | The paper describes the radiosynthesis and biodistribution of an RGD peptide PET tracer, where aspartic acid is merely a component of the peptide sequence (RGD) and not the subject drug being studied for PK parameters. |
| popPK | Liu_2016 | irrelevant | 0 | 0 | The paper describes the synthesis and antiviral activity of nucleoside prodrugs, using aspartic acid as a structural component of a prodrug, not as a subject drug for pharmacokinetic modeling. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper reports the discovery and pharmacodynamics of a TRPV1 peptide inhibitor (P5), containing no pharmacokinetic data for aspartic acid. |
| PGx | Lockridge_1990 | not_relevant | 1 | 0 | The paper discusses the metabolism of succinylcholine, not aspartic acid; the reference to aspartic acid pertains to an amino acid substitution in the enzyme protein, not the drug itself. |
| popPK | Low_2015 | irrelevant | 0 | 0 | The paper focuses on the biodistribution of a GSK3β inhibitor drug using aspartic acid as a targeting ligand, not on the pharmacokinetics of aspartic acid itself as the subject drug. |
| popPK | Lu_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of GK-A, GK-2, and Eucomic acid, not aspartic acid itself, and aspartic acid is only mentioned as part of the chemical name of GK-A. |
| popPK | Luo_2020 | irrelevant | 0 | 0 | The study investigates rabies virus pathogenicity and amino acid mutations, not the pharmacokinetics of aspartic acid. |
| popPK | López-Hernández_2009 | irrelevant | 0 | 0 | The paper studies neuronal nicotinic receptors in oocytes and uses "aspartic acid" only as a chemical name for a point mutation (S336D) to mimic phosphorylation, not as a pharmacokinetic drug subject. |
| popPK | Lötsch_2026 | irrelevant | 0 | 0 | The paper is a computational drug repurposing analysis and contains no pharmacokinetic parameters or quantitative disposition data for aspartic acid. |
| PGx | Lüttmann_1994 | not_relevant | 0 | 0 | The paper describes a structural variant of the protein apolipoprotein C-III, not the pharmacokinetics or pharmacodynamics of the amino acid aspartic acid as a drug. |
| PGx | MINNICHI_1965 | not_relevant | 0 | 0 | The paper discusses a hemoglobin variant (Hb Hope) and is unrelated to the pharmacokinetics or pharmacodynamics of aspartic acid. |
| popPK | Madsen_1996 | irrelevant | 0 | 0 | The paper focuses on the synthesis, stereochemistry, and receptor binding/pharmacology of an NMDA receptor agonist (AMAA), not the pharmacokinetic disposition parameters (CL, V, etc.) of the drug aspartic acid. |
| popPK | Madsen_2001 | irrelevant | 0 | 0 | The paper is a pharmacological study of 3-isoxazolol amino acids as glutamate receptor antagonists and does not report pharmacokinetic parameters for aspartic acid. |
| popPK | Maese_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of recombinant Erwinia asparaginase (JZP458), an enzyme, not the amino acid aspartic acid. |
| popPK | Magistretti_1981 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of VIP effects on glycogenolysis in mouse cortical slices, where aspartic acid is only used as a negative control neurotransmitter, not as a subject drug for PK analysis. |
| popPK | Majrashi_2021 | irrelevant | 0 | 0 | The paper focuses on the neuroprotective effects of beta-hydroxybutyric acid in cell lines and mentions N-methyl-D-aspartic acid only as a pharmacodynamic target, not as the subject of a PK study for aspartic acid. |
| popPK | Maqsood_2020 | irrelevant | 0 | 0 | The paper is a transcriptomic study on fungicide resistance in the fungus Botrytis cinerea and does not report pharmacokinetic parameters for aspartic acid. |
| popPK | Marin_1993 | irrelevant | 0 | 0 | The paper studies in vitro cell signaling in mouse astrocytes and does not report pharmacokinetic parameters for aspartic acid. |
| PGx | Martin_1997 | not_relevant | 0 | 0 | The paper reports on a bacterial enzyme mutation, not a human pharmacogenomic effect on a drug's PK/PD. |
| popPK | Martinez_2026 | irrelevant | 0 | 0 | The paper is a review of Tamarindus indica's health benefits and does not contain pharmacokinetic data for aspartic acid. |
| popPK | Mastriani_2021 | irrelevant | 0 | 0 | The paper is a bioinformatic analysis of SARS-CoV-2 genome evolution and protein structure predictions, containing no pharmacokinetic data or parameters for aspartic acid. |
| PGx | Matsushita_2003 | not_relevant | 0 | 0 | The paper focuses on tissue engineering and cell culture methods for fetal hepatocytes and does not report any pharmacogenomic effect of a gene variant on a pharmacokinetic or pharmacodynamic parameter of the drug aspartic_acid. |
| popPK | Matthews_1991 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of ion flux in rat brain membrane vesicles, not a pharmacokinetic study reporting disposition parameters for aspartic acid. |
| PGx | McQuaid_2022 | not_relevant | 0 | 0 | The paper discusses a genetic variant in GINS3 affecting DNA replication and Meier-Gorlin syndrome, with no mention of pharmacokinetics or pharmacodynamics of the drug aspartic acid. |
| PGx | Melemenidis_2015 | not_relevant | 0 | 0 | The paper investigates MRI imaging agents (RGD-iron oxide) and does not discuss pharmacogenomics or pharmacokinetics/pharmacodynamics of aspartic acid. |
| popPK | Meng_2024 | irrelevant | 0 | 0 | The study focuses on liposome tracking using fluorescent probes in mice and does not report pharmacokinetic parameters for aspartic acid. |
| popPK | Miletić_2020 | irrelevant | 0 | 0 | The paper is about the antioxidant activity of mushroom exopolysaccharides and mentions aspartic acid only as a constituent component, with no pharmacokinetic data. |
| popPK | Miljak_2026 | irrelevant | 0 | 0 | The study focuses on the formulation and in-vitro characterization of alpha-lipoic acid, not the pharmacokinetics of aspartic acid. |
| popPK | Modi_1995 | irrelevant | 0 | 0 | The study examines the pharmacokinetics of TP-9201, a GPIIbIIIa antagonist peptide, not aspartic acid. |
| popPK | Moritz_2017 | irrelevant | 0 | 0 | The paper is a review on monoclonal antibody modifications and mentions aspartic acid only in the context of chemical structure (iso-Asp), not as a subject drug for PK analysis. |
| popPK | Nakajima_1992 | irrelevant | 0 | 0 | The paper is an electrophysiological study on G-protein-mediated potassium channels, using aspartic acid merely as an intracellular buffer ion rather than as a subject drug for pharmacokinetic analysis. |
| popPK | Nakajima_1994 | irrelevant | 0 | 0 | The study focuses on the biodistribution and tumor imaging efficacy of a 99mTc-labeled porphyrin derivative containing aspartic acid as a ligand, not the pharmacokinetics of free aspartic acid. |
| popPK | Namboori_2013 | irrelevant | 0 | 0 | The paper focuses on computational modeling of hydrogels for drug delivery and does not report quantitative pharmacokinetic parameters for aspartic acid as a drug. |
| popPK | Navarro_1994 | irrelevant | 0 | 0 | The study focuses on the release of noradrenaline from rat hypothalamus and does not report pharmacokinetic parameters for aspartic acid. |
| popPK | Nguyen_2021 | irrelevant | 0 | 0 | The paper focuses on the imaging properties of gold nanoparticles in rabbits, and aspartic acid is only mentioned as part of an RGD peptide sequence, not as the subject of a pharmacokinetic study. |
| popPK | Noiri_1994 | irrelevant | 0 | 0 | The paper studies the pharmacodynamic effects of cyclic RGD peptides on acute renal failure, not the pharmacokinetic parameters of aspartic acid. |
| popPK | Noiri_1996 | irrelevant | 0 | 0 | The study investigates the biodistribution of a radiolabeled RGD peptide in rats, not the pharmacokinetics of aspartic acid as a drug. |
| popPK | Ogawa_2019 | irrelevant | 0 | 0 | The paper is a review of radiotheranostics probes and does not report pharmacokinetic parameters for the drug aspartic acid. |
| popPK | Ogawa_2024 | irrelevant | 0 | 0 | The paper focuses on radiogallium-labeled bone-imaging probes using glutamic acid peptides, with aspartic acid peptides mentioned only as a comparative reference for carboxy group density, not as the subject of a PK study. |
| PGx | Parboosingh_1995 | not_relevant | 0 | 0 | The paper investigates mutations in antioxidant genes in Parkinson's disease patients and does not report any pharmacokinetic or pharmacodynamic effects of genetic variants on aspartic acid. |
| popPK | Paredes-Gamero_2010 | irrelevant | 0 | 0 | The study investigates the mechanism of heparin-induced vascular relaxation in rat aorta and does not report pharmacokinetic parameters for aspartic acid. |
| popPK | Park_2024 | irrelevant | 0 | 0 | The study concerns the pharmacokinetics of a nanoparticle bioprobe (cRGD-ZW800-PEG), not the drug aspartic acid itself. |
| PGx | Patel_2022 | not_relevant | 0 | 0 | The paper discusses plant physiology and metabolomics in peanuts, not human pharmacogenomics or drug pharmacokinetics. |
| popPK | Pawar_2016 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of doxorubicin, not aspartic acid. |
| popPK | Pearson_2026 | irrelevant | 0 | 0 | The paper studies the metabolomic effects of retatrutide and does not report pharmacokinetic parameters for aspartic acid. |
| popPK | Peng_2026 | irrelevant | 0 | 0 | The study focuses on ophthalmic nanomedicine formulation and therapeutic efficacy in a mouse model, with no pharmacokinetic parameter extraction for aspartic acid. |
| PGx | Pesti_1994 | not_relevant | 0 | 0 | The paper studies dietary amino acid supplementation in chickens, not the pharmacokinetics of aspartic acid as a drug. |
| popPK | Pilc_1996 | irrelevant | 0 | 0 | The study investigates neurotransmitter signaling (metabotropic glutamate receptors) in rat brain slices and does not contain any pharmacokinetic data for aspartic acid. |
| PGx | Porri_2026 | not_relevant | 0 | 0 | The paper reports on a specific amino acid substitution (G255D) in a herbicide target enzyme, which is not a human pharmacogenomic effect. |
| popPK | Qanash_2026 | irrelevant | 0 | 0 | The study is a phytochemical and in-vitro biological evaluation of plant seed extracts, not a pharmacokinetic study of aspartic acid. |
| PGx | Qian_2020 | not_relevant | 0 | 0 | The paper describes protein engineering of an enzyme for industrial biocatalysis, not a pharmacogenomic study of a drug's PK/PD in humans. |
| popPK | Qiao_2021 | irrelevant | 0 | 0 | The paper is a review of nanomedicine for ARDS and contains no pharmacokinetic data for aspartic acid. |
| popPK | Ray_2001 | irrelevant | 0 | 0 | The study examines behavioral thermal preference in rats following neurotoxin (NMDA) administration and contains no pharmacokinetic data or disposition parameters. |
| popPK | Rega_2026 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of Cilengitide in aortic aneurysms and does not report pharmacokinetic parameters for aspartic acid. |
| PGx | Rezaei_2021 | not_relevant | 0 | 0 | The paper analyzes pharmacodynamic outcomes (CDR scores) and disease risk associations with HLA alleles, rather than reporting how genetic variants affect the pharmacokinetic or pharmacodynamic parameters of the molecule aspartic acid. |
| PGx | Robinson_2017 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions in zebrafish and does not report on pharmacogenomic effects or variations affecting PK/PD parameters of aspartic_acid. |
| popPK | Ronken_1994 | irrelevant | 0 | 0 | The paper studies the neurophysiology of opioid receptors in cultured neurons and does not report pharmacokinetic parameters for aspartic acid. |
| popPK | Saddam_2026 | irrelevant | 0 | 0 | The paper is a review on herbal nanotechnology for UTIs and does not report pharmacokinetic parameters for aspartic acid. |
| PGx | Sahoo_2025 | not_relevant | 0 | 0 | The paper focuses on the metabolomics of Mycobacterium tuberculosis isolates, not the pharmacogenomics of a drug. |
| popPK | Sakash_2000 | irrelevant | 0 | 0 | The paper is a structural biology study on *E. coli* aspartate transcarbamoylase (an enzyme), not a pharmacokinetic study of the drug aspartic acid. |
| popPK | Sanches_2026 | irrelevant | 0 | 0 | The paper is about biomarkers for papillary thyroid cancer using machine learning and does not contain pharmacokinetic data for aspartic acid. |
| popPK | Scheiner-Bobis_1997 | irrelevant | 0 | 0 | The paper studies the mechanism of the sodium pump using an aspartic acid to alanine mutation, not the pharmacokinetics of the amino acid aspartic acid as a drug. |
| popPK | Schofield_2003 | irrelevant | 0 | 0 | The paper studies a specific amino acid residue (Asp-148) in a receptor protein, not the pharmacokinetics of aspartic acid as a drug or metabolite. |
| PGx | Scholze_2020 | not_relevant | 2 | 2 | The paper reviews the genetic variation (D398N) in the nicotinic acetylcholine receptor subunit (target of nicotine), not the pharmacokinetics or pharmacodynamics of aspartic acid (the drug specified in the query). |
| PGx | Schröder_2016 | not_relevant | 0 | 0 | The paper investigates the role of mitochondrial gene polymorphisms in the development of non-alcoholic steatohepatitis (NASH) and does not report any pharmacokinetic or pharmacodynamic effects for aspartic acid or any other drug. |
| PGx | Shankarishan_2011 | not_relevant | 0 | 0 | The paper reports the prevalence of a genetic variant (eNOS Glu298Asp) in a population but does not analyze the pharmacokinetics or pharmacodynamics of any specific drug. |
| popPK | Sharma_2014 | irrelevant | 0 | 0 | The paper is an in-silico study on monoclonal antibodies and does not report pharmacokinetic parameters for aspartic acid. |
| popPK | Shino_1991 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the drug E4101, while aspartic acid is only used as a co-administered excipient/comparator to enhance bioavailability, not as the subject drug. |
| PGx | Singh_2019 | not_relevant | 0 | 0 | The paper focuses on a polymeric micelle formulation (PLGA-Aspartic Acid) to deliver Docetaxel; it does not investigate genetic variants affecting the pharmacokinetics or pharmacodynamics of aspartic acid. |
| popPK | Sinha_2008 | irrelevant | 0 | 0 | The paper is a synthetic chemistry study on indole derivatives; aspartic acid is a reactant used to make a ligand, not the subject of a pharmacokinetic analysis for the drug aspartic acid. |
| popPK | Slack_2016 | irrelevant | 0 | 0 | The paper characterizes the binding kinetics of a peptide (A20FMDV2) to integrins, not the pharmacokinetics of the drug aspartic acid. |
| PGx | Slingerland_1991 | not_relevant | 0 | 0 | The paper discusses p53 mutations in leukemia and mentions a valine-to-aspartic acid substitution in a protein, but it does not study the drug aspartic acid or its PK/PD parameters. |
| popPK | Stensbøl_2002 | irrelevant | 0 | 0 | The paper focuses on the synthesis and in vitro pharmacology of glutamic acid analogues, not the pharmacokinetics of aspartic acid. |
| popPK | Subramani_2023 | irrelevant | 0 | 0 | The paper investigates the molecular mechanism of the transcriptional coregulator CITED1 in macrophages and contains no pharmacokinetic data for the drug aspartic acid. |
| popPK | Talluri_2023 | irrelevant | 0 | 0 | The paper is a review of L-asparaginase (an enzyme) delivery systems and discusses aspartic acid only as a metabolic byproduct of the enzyme's reaction, not as a drug with pharmacokinetic parameters. |
| popPK | Tammimäki_2012 | irrelevant | 0 | 0 | The study investigates the pharmacology of nicotinic acetylcholine receptors in vitro and does not report pharmacokinetic parameters for the amino acid aspartic acid. |
| PGx | Tammimäki_2012 | not_relevant | 0 | 0 | The study investigates a genetic variant in the CHRNA5 receptor gene, not a pharmacogenomic effect on the PK/PD of the amino acid aspartic acid. |
| popPK | Tan_2024 | irrelevant | 0 | 0 | The study describes an HPLC method for measuring L-asparaginase activity (using L-aspartic acid as a substrate/product) in ALL patients, not the pharmacokinetics of aspartic acid itself. |
| popPK | Tapia-Arancibia_1989 | irrelevant | 0 | 0 | The study investigates the effect of excitatory amino acids (including NMDA) on somatostatin release in cultured neurons, not the pharmacokinetics of aspartic acid. |
| popPK | Thammavongsa_2011 | irrelevant | 0 | 0 | The paper is an in-vitro enzymatic study of bacterial adenosine synthase involving an aspartic acid residue mutation, not a pharmacokinetic study of aspartic acid as a drug. |
| popPK | Tomasi_2011 | irrelevant | 0 | 0 | The paper is an imaging (PET) study of the radiotracer [¹⁸F]fluciclatide, which is structurally related to RGD peptides, but does not report PK parameters for the free drug aspartic acid. |
| popPK | Tsai_1988 | irrelevant | 0 | 0 | The paper describes in vitro receptor agonism of CPAA, a structural analog of aspartic acid, and contains no pharmacokinetic parameters for aspartic acid. |
| popPK | Tulkens_1991 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and toxicity of netilmicin and amikacin, not aspartic acid (poly-L-aspartic acid is mentioned only in the context of a separate animal mechanism study for nephroprotection, with no PK data provided for it). |
| popPK | Urbano_2014 | irrelevant | 0 | 0 | The study focuses on the behavioral efficacy of D-cycloserine in autism, not the pharmacokinetics of aspartic acid. |
| popPK | Uri_1994 | irrelevant | 0 | 0 | The paper describes aspartic acid as a structural component of synthetic receptor ligands, not as a subject drug for pharmacokinetic analysis. |
| popPK | Vaidya_2023 | irrelevant | 0 | 0 | The study focuses on a commercial amino acid composition (AXA1665) and does not report specific pharmacokinetic disposition parameters (CL, V, etc.) for aspartic acid as the subject drug. |
| PGx | Vanajothi_2012 | not_relevant | 0 | 0 | The paper analyzes the structural impact of a KIT mutation on binding affinity of sunitinib and HDAC inhibitors, not the pharmacokinetics or pharmacodynamics of aspartic acid. |
| popPK | Vandenberg_1993 | irrelevant | 0 | 0 | The paper is a structural biology study on glycine receptors and mentions aspartic acid only as an amino acid residue, not as a pharmacokinetic subject. |
| PGx | Vaughan_2016 | not_relevant | 0 | 0 | The paper investigates the ACE polymorphism on exercise-induced muscle metabolism and glucose regulation, not the pharmacokinetics or pharmacodynamics of the drug aspartic acid. |
| PGx | Velarde_2017 | not_relevant | 0 | 0 | The paper studies bacterial toxin interactions and virulence mechanisms, not human pharmacogenomics or drug pharmacokinetics/pharmacodynamics. |
| popPK | Velikyan_2018 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of a 68Ga-labeled RGD peptide, not the free drug aspartic acid, and contains no PK parameters for aspartic acid. |
| PGx | Verderio_1995 | not_relevant | 0 | 0 | The paper describes mutations in the CPT II enzyme gene causing a metabolic disease, not the pharmacogenomics of aspartic acid as a drug. |
| popPK | Walker_2017 | irrelevant | 0 | 0 | The paper studies the spatial distribution of NMDAR-driven calcium signals in hippocampal neurons (in vitro/neuronal culture) and does not report pharmacokinetic parameters for aspartic acid. |
| popPK | Wang_1991 | irrelevant | 0 | 0 | The paper is a molecular biology study on adrenergic receptor mutagenesis and does not involve the pharmacokinetics of the amino acid aspartic acid. |
| PGx | Wang_2006 | not_relevant | 0 | 0 | The paper analyzes enzyme activity of recombinant NAPE-PLD and does not report pharmacogenomic effects on PK/PD parameters of the drug. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The subject drug is the photosensitizer DYSP-C34 (which contains an aspartyl group), not aspartic acid itself. |
| popPK | Wani_2021 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of crocetin on Alzheimer's disease in mice and does not report pharmacokinetic parameters for aspartic acid. |
| PGx | Wani_2021 | not_relevant | 0 | 0 | The paper studies crocetin in Alzheimer's disease models and does not report pharmacokinetic or pharmacodynamic parameters for aspartic acid. |
| PGx | Weller_2025 | not_relevant | 0 | 0 | The paper discusses RAS mutations and inhibitor mechanisms, not pharmacogenomic effects on the PK/PD of aspartic acid. |
| popPK | Whittem_1996 | irrelevant | 0 | 0 | The study examines the effect of polyaspartic acid on the pharmacokinetics of gentamicin, not the pharmacokinetic parameters of aspartic acid itself. |
| popPK | Wilkinson_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Compound 8 (an integrin inhibitor), not the drug aspartic acid (aspartic_acid). |
| PGx | Wolf_1999 | not_relevant | 0 | 0 | The text discusses aspartic acid as a structural residue in the CYP2D6 enzyme, not as a drug with pharmacokinetic parameters, and provides no quantitative data. |
| PGx | Wonodi_2010 | not_relevant | 0 | 0 | The paper discusses the kynurenine pathway in schizophrenia and mentions a gene variant associated with neurocognitive deficits, but it does not report a pharmacokinetic or pharmacodynamic parameter of the drug aspartic acid. |
| popPK | Würthwein_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of PEGylated asparaginase (a drug), not the amino acid aspartic acid, which is only mentioned as part of the name of the AHA assay used for measurement. |
| popPK | Xing_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of faropenem, using aspartic acid only as a metabolite biomarker rather than the subject drug. |
| popPK | Xiong_2005 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of Doxorubicin (DOX), not aspartic acid. |
| PGx | Xiong_2008 | not_relevant | 0 | 0 | The paper studies the catalytic mechanism of UGT1A10 regarding UDP-glucuronic acid binding, not the pharmacokinetics or pharmacodynamics of the amino acid aspartic acid. |
| popPK | Xu_2020 | irrelevant | 0 | 0 | The paper is a study on Huntington's disease and mentions aspartic acid only as a component of a phospho-mimetic mutation (S421D), not as a pharmacokinetic subject. |
| popPK | Xu_2025 | irrelevant | 0 | 0 | The paper describes a chemical method for protein functionalization and does not contain any pharmacokinetic data or parameters for aspartic acid. |
| popPK | Yadav_2026 | irrelevant | 0 | 0 | The paper describes a de novo drug design software tool (LigGen) and does not report pharmacokinetic parameters for aspartic acid. |
| popPK | Yamada_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug enzyme l-asparaginase (ASNase) or its polyoxazoline-conjugated form (POx-ASNase), not on the pharmacokinetic disposition parameters of the metabolite aspartic acid. |
| popPK | Yamashita_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of indomethacin in mice, using aspartic acid merely as a component for hydrophobic ion pairing in the micelle formulation, not as the drug being studied for PK. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The paper is a microbiome/metabolome study of HPV infection in women and does not report any pharmacokinetic parameters (CL, V, etc.) for aspartic acid. |
| popPK | Yatzidis_2004 | irrelevant | 0 | 0 | The study reports clinical outcomes (GFR, urine volume, serum chemistry) of an amino acid supplement regimen, not pharmacokinetic parameters (CL, V, t1/2) for aspartic acid. |
| popPK | Yi_2023 | irrelevant | 0 | 0 | The paper studies antibody structure and stability, not the pharmacokinetics of aspartic acid as a drug. |
| PGx | Yu_2004 | not_relevant | 0 | 0 | The paper discusses CYP2D6 and its substrates (like debrisoquine and tryptamines), but does not report pharmacokinetic or pharmacodynamic data for aspartic acid. |
| PGx | Yu_2006 | not_relevant | 0 | 0 | The paper studies UGT1A1 mutations associated with Gilbert's syndrome (bilirubin metabolism) and does not report pharmacokinetic or pharmacodynamic effects of aspartic acid. |
| popPK | Yu_2022 | irrelevant | 0 | 0 | The study focuses on the photodynamic therapy efficacy and biodistribution of an aspartic acid-modified photosensitizer, not the pharmacokinetic parameters of aspartic acid itself. |
| popPK | Zhang_2016 | irrelevant | 0 | 0 | The paper studies YY-23, a timosaponin derivative, and focuses on NMDA receptor activity and behavioral effects in mice, with no data on the pharmacokinetics of aspartic acid. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The paper is a review on autophagy in Parkinson's disease and does not report pharmacokinetic parameters for aspartic acid. |
| popPK | Zhang_2024 | irrelevant | 0 | 0 | The study focuses on the delivery of boron (BSH) via nanoparticles for cancer therapy, and mentions "aspartic acid" only as part of a peptide structure (cRGD), not as a pharmacokinetic subject. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper studies collagen peptides (specifically DCDPRL) for antioxidant/hypoglycemic effects, not the pharmacokinetics of the amino acid aspartic acid. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The study evaluates 68Ga-labeled CXCR4 radiotracers for PET imaging, not the pharmacokinetics of aspartic acid itself. |
| popPK | Zhu_2020 | irrelevant | 0 | 0 | The study investigates the clinical efficacy of methylprednisolone in COVID-19 patients, not the pharmacokinetics of aspartic acid (the mention of aspartic acid aminotransferase is a clinical biomarker, not a drug subject to PK modeling). |
| PGx | van_2001 | not_relevant | 0 | 0 | The paper describes the structural biology of a bacterial transcription factor, unrelated to the pharmacokinetics or pharmacodynamics of aspartic acid. |
| popPK | Španěl_2015 | irrelevant | 2 | 3 | The study focuses on the pharmacokinetics of the hydrolysis product methanol, not aspartic acid, and does not report specific PK parameters (CL, V, etc.) for aspartic acid. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Baspartic_acid%5D&amp;body=Drug%3A%20aspartic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_aspartic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
