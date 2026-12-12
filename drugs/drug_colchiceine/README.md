<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Colchiceine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Colchiceine_Thomas1989_reference&quot;,&quot;label&quot;:&quot;Thomas_1989_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_colchiceine/Colchiceine_Thomas1989_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# Colchiceine

- **generic name:** Colchiceine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15534](https://go.drugbank.com/drugs/DB15534) · **PubChem:** none
- **molar mass:** 385.416 g/mol (C21H23NO6) — DrugBank
- **groups:** approved

## About

**Description.** Colchiceine is one of several metabolites of the anti-gout medication [colchicine].[A192714]

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB15534">DrugBank DB15534</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| colchiceine | parent | 385.416 | C21H23NO6 | DrugBank | — | Rochdi_1994, Thomas_1989, Wright_2025 |
| colchicine | metabolite | 399.443 | C22H25NO6 | PubChem | [6167](https://pubchem.ncbi.nlm.nih.gov/compound/6167) | Rochdi_1994, Thomas_1989, Wright_2025 |

## Start here

> **Thomas_1989_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> healthy adult males. [Run it in the simulator](drugs/drug_colchiceine/Colchiceine_Thomas1989_reference.md?tab=Simulation) · [record](drugs/drug_colchiceine/Colchiceine_Thomas1989_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Rochdi_1994 · CL</text><circle cx="197.4" cy="30.0" r="4" fill="#ef6c00"><title>Rochdi_1994 · CL: 10.5 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Thomas_1989 · CL/F</text><circle cx="371.9" cy="46.0" r="4" fill="#78909c"><title>Thomas_1989 · CL/F: 33.1 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. ·/kg: given per kg in the paper, shown for a 70 kg adult. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Thomas_1989_reference](drugs/drug_colchiceine/Colchiceine_Thomas1989_reference.md) | ▶ model + simulator | 1-compartment, oral | 3 | Thomas G et al., Zero-order absorption and linear dispos…, European journal of clinica… (1989) | [10.1007/BF00609430](https://doi.org/10.1007/BF00609430) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 't1/2 lambda 2' 1…</sub> | [Rochdi_1994_reference](drugs/drug_colchiceine/Colchiceine_Rochdi1994_reference.md) | — | 1-compartment (no model) | 6 | Rochdi M et al., Pharmacokinetics and absolute bioavaila…, European journal of clinica… (1994) | [10.1007/BF00194404](https://doi.org/10.1007/BF00194404) |
| <span class="pk-rf" hidden data-species="mouse" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Chen_2007_reference](drugs/drug_colchiceine/Colchiceine_Chen2007_reference.md) | — | 1-compartment (no model) | 0 | Chen QH et al., Determination of colchicine in mouse pl…, Yakugaku zasshi : Journal o… (2007) | [10.1248/yakushi.127.1485](https://doi.org/10.1248/yakushi.127.1485) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [Wright_2025_reference](drugs/drug_colchiceine/Colchiceine_Wright2025_reference.md) | — | 1-compartment (no model) | 0 | Wright DFB et al., The Influence of Patient Factors on the…, Clinical pharmacokinetics (2025) | [10.1007/s40262-025-01551-y](https://doi.org/10.1007/s40262-025-01551-y) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Fukamauchi_1991_m2_mAChR_mRNA](drugs/drug_colchiceine/pd_Fukamauchi_1991_m2_mAChR_mRNA.md) | m2-muscarinic acetylcholine receptor mRNA ← colchiceine · direct Emax (saturable) effect | — | Fukamauchi F et al., m2- and m3-muscarinic acetylcholine rec…, Molecular and cellular neur… (1991) | [10.1016/1044-7431(91)90061-r](https://doi.org/10.1016/1044-7431(91)90061-r) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [March_1994_DNA_synthesis](drugs/drug_colchiceine/pd_March_1994_DNA_synthesis.md) | DNA synthesis ← colchicine analogue · direct sigmoid Emax (Hill) effect | — | March KL et al., Biodegradable microspheres containing a…, Circulation (1994) | [10.1161/01.cir.89.5.1929](https://doi.org/10.1161/01.cir.89.5.1929) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Weiner_1998_GABA_currents](drugs/drug_colchiceine/pd_Weiner_1998_GABA_currents.md) | GABA currents ← colchicine · categorical (graded) response model | — | Weiner JL et al., Colchicine is a competitive antagonist…, The Journal of pharmacology… (1998) | — |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Kohl_2023_peak_depression](drugs/drug_colchiceine/pd_Kohl_2023_peak_depression.md) | % peak depression ← colchiceine · inhibition effect | — | Kohl Y et al., Rapid identification of in vitro cell t…, Bioelectrochemistry (Amster… (2023) | [10.1016/j.bioelechem.2023.108467](https://doi.org/10.1016/j.bioelechem.2023.108467) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=colchiceine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| distribution | blood | `ALB` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: BRD4 (inhibitor), TUBA1A (binder), TUBB (binder).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 23:01 | 13:56 | 2/2/0 | 3/1/0 | 0/0/0 | 590,640/51,485 | einfracz / qwen3.8-27b | 12 | 5/7 | 12/0 | 0 |

## Coverage

- **PubMed hits:** 81 matched, 78 returned
- **screened:** 14  ·  **relevant:** 3
- **records:** 4  ·  extracted 1  ·  needs review 1  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Rochdi_1994.pdf` | Rochdi M et al., Pharmacokinetics and absolute bioavaila…, European journal of clinica… (1994) | popPK | 10 | [10.1007/BF00194404](https://doi.org/10.1007/BF00194404) | [7957521](https://pubmed.ncbi.nlm.nih.gov/7957521) | The paper reports a detailed compartmental pharmacokinetic study of colchicine with specific numeric values for clearance, volume of distribution, and half-lives directly provided in the text. |
| `Thomas_1989.pdf` | Thomas G et al., Zero-order absorption and linear dispos…, European journal of clinica… (1989) | popPK | 10 | [10.1007/BF00609430](https://doi.org/10.1007/BF00609430) | [2591469](https://pubmed.ncbi.nlm.nih.gov/2591469) | The abstract explicitly reports numeric values for terminal half-life, apparent volume of distribution (Vss/f), and systemic clearance (CL/f) for colchicine in human volunteers. |

<sub>queue written 2026-12-11 22:58 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Akay_2026 | irrelevant | 0 | 0 | The study is a clinical outcome analysis of canakinumab in colchicine-resistant patients and does not report any pharmacokinetic parameters for colchiceine. |
| popPK | Alali_2006 | irrelevant | 0 | 0 | The paper describes phytochemical isolation and in vitro cytotoxicity (EC50) of colchicine, but contains no pharmacokinetic parameters (CL, V, t1/2) or disposition data. |
| popPK | Awasthi_1999 | irrelevant | 2 | 3 | The study is an in vitro mechanistic investigation of transporter kinetics (Km, kcat) rather than a pharmacokinetic study reporting systemic disposition parameters like clearance or volume of distribution. |
| popPK | Ban_1991 | irrelevant | 0 | 0 | The paper is a receptor mapping study using colchicine as a tool for lesioning neurons, not a pharmacokinetic study of colchiceine. |
| popPK | Banerjee_2023 | irrelevant | 0 | 0 | The paper is a meta-analysis regarding SGLT2 inhibitors and gout, where colchicine is mentioned only as a comparator medication in the outcome definition, not as a subject of pharmacokinetic study. |
| popPK | Bérczi_1993 | irrelevant | 0 | 0 | The study focuses on doxorubicin-transferrin conjugates and iron uptake in K562 cells, with colchicine only mentioned as an ineffective inhibitor; no colchicine PK parameters are reported. |
| popPK | Chen_2007 | relevant | 7 | 3 | The study reports pharmacokinetic data for colchicine in mice using a three-compartment model, but specific numeric values for clearance (CL), volume (V), and intercompartmental clearance (Q) are not present in the text, only half-lives and a reference to a figure for plasma levels. |
| popPK | Chopra_2016 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of the novel compound AK301, where colchicine is used only as a comparator agent, and no pharmacokinetic parameters for colchiceine are reported. |
| popPK | Choudhary_2023 | irrelevant | 0 | 0 | The paper describes the design and efficacy of novel microtubule inhibitors binding to the colchicine site, not the pharmacokinetics of colchicine itself. |
| popPK | Cisternino_2003 | irrelevant | 2 | 1 | The study focuses on mechanistic P-gp transport across the rat blood-brain barrier and reports no standard population pharmacokinetic parameters (CL, V, ka) for colchiceine. |
| popPK | Cisternino_2004 | irrelevant | 0 | 0 | The study is an in situ mechanistic study of P-glycoprotein transport at the blood-brain barrier in mice, not a population-pharmacokinetic study of colchicine. |
| popPK | Declèves_2006 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cellular transport in cancer cell lines, not a pharmacokinetic study of colchiceine (note: paper studies colchicine, not colchiceine) in human or animal subjects. |
| popPK | DoKhac_1983 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study on rat myometrium investigating microtubule dynamics, not a pharmacokinetic study of colchicine. |
| popPK | Dyszlewski_2002 | irrelevant | 0 | 0 | The study characterizes a radioactive tracer (Tc-CO-MIBI) as a P-glycoprotein probe, and colchiceine is only mentioned as a tool for selecting drug-resistant cell lines, with no pharmacokinetic parameters for colchiceine reported. |
| popPK | Escala_2020 | irrelevant | 0 | 0 | The provided evidence consists of garbled text and unreadable characters, making it impossible to identify the drug or extract any quantitative pharmacokinetic parameters. |
| popPK | Fukamauchi_1991 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of muscarinic receptor mRNA regulation in rat cerebellar granule cells, reporting no pharmacokinetic parameters for colchicine. |
| popPK | Furukawa_2000 | irrelevant | 0 | 0 | The study investigates the effects of axonal injury on NMDA receptors and uses colchicine as a mechanistic tool to rule out axonal flow disruption, not to measure pharmacokinetic parameters. |
| popPK | Garty_1986 | irrelevant | 0 | 0 | The paper investigates calcium regulation of sodium channels in toad bladder epithelium, where colchicine is only mentioned as a negative control reagent, containing no pharmacokinetic data for the drug. |
| popPK | Gavazzo_2011 | irrelevant | 0 | 0 | The study investigates NMDA receptor currents in Xenopus oocytes and HEK293 cells, using colchicine only as a cytokeleton perturbing agent to test mechanistic dependencies, not as a subject of pharmacokinetic analysis. |
| popPK | Gururaja_2006 | irrelevant | 0 | 0 | The paper is a mechanistic study on a new drug (R-253) and only mentions colchiceine as a tool for binding site competition, reporting no colchiceine pharmacokinetic parameters. |
| popPK | Hennighausen_1988 | irrelevant | 0 | 0 | Colchiceine is used as a mitotic blocker to assess the effects of dithiocarbamates, not as a subject for pharmacokinetic analysis. |
| popPK | Hour_2000 | irrelevant | 0 | 0 | The paper focuses on the synthesis and cytotoxicity of quinazolinone compounds, using colchicine only as a comparative reference for antimitotic activity, with no PK data reported. |
| popPK | Hutcheson_1996 | irrelevant | 0 | 0 | The paper is a mechanistic study of mechanotransduction in rabbit aorta where colchicine is used as a pharmacological tool to disrupt microtubules, not as the subject of a pharmacokinetic analysis. |
| popPK | Kasibhatla_2004 | irrelevant | 0 | 0 | The paper focuses on novel apoptosis-inducing compounds (MX-series) that bind to the colchicine site, but does not report pharmacokinetic parameters for colchiceine itself. |
| popPK | Kemnitzer_2004 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological and mechanistic study of 4-aryl-4H-chromenes as apoptosis inducers; colchiceine is only mentioned as a reference compound for tubulin binding, and no PK parameters are reported. |
| popPK | Kohl_2023 | irrelevant | 0 | 0 | The paper is an in-vitro toxicology study using cell lines and membrane sensors, reporting EC50 and toxicity metrics, not pharmacokinetic parameters for colchiceine. |
| popPK | Kozan_2026 | irrelevant | 0 | 0 | The study focuses on the in vitro anthelmintic activity and molecular docking of Avena sativa extracts, with no pharmacokinetic data or parameters reported for colchiceine. |
| popPK | Kreydiyyeh_1990 | irrelevant | 0 | 0 | Colchicine is used as a cytoskeletal perturbing agent to study butyric acid transport, not as the subject drug for pharmacokinetic parameter estimation. |
| popPK | Kreydiyyeh_1992 | irrelevant | 0 | 0 | The study investigates the effect of colchicine on linoleic acid transport and permeability coefficients in rat jejunal enterocytes, rather than reporting pharmacokinetic parameters for colchicine itself. |
| popPK | Krug_2013 | irrelevant | 0 | 0 | The paper is an in vitro toxicology study focusing on the effects of colchicine on neuronal neurite growth, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Lee_2011 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on combretastatin analogs focusing on in-vitro cytotoxicity and mechanism, containing no pharmacokinetic data for colchicine. |
| popPK | Leonard_1990 | irrelevant | 0 | 0 | The study is a mechanistic in vitro investigation of iodothyronine deiodinase regulation where colchicine is used only as an experimental inhibitor of actin polymerization, not as the subject of pharmacokinetic analysis. |
| popPK | Li_2006 | irrelevant | 0 | 0 | The study is an in-vitro toxicity assessment using EC50 values and does not report quantitative pharmacokinetic parameters (e.g., clearance, volume, half-life) for colchicine. |
| popPK | March_1994 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic assessment of a colchicine analogue's effect on cell proliferation and DNA synthesis, not a pharmacokinetic study of colchiceine. |
| popPK | Morrow_2001 | irrelevant | 0 | 0 | The study is a toxicological bioassay using Daphnia pulex, not a pharmacokinetic study of colchiceine. |
| popPK | Muller_2008 | irrelevant | 0 | 0 | The paper studies uranium uptake in LLC-PK1 cells where colchicine is used only as a tool compound to inhibit endocytosis, not as a subject of pharmacokinetic analysis. |
| popPK | Nassar_1991 | irrelevant | 0 | 0 | This is an in-vitro/in-vivo mechanistic study of colchicine's effect on calcium absorption, not a pharmacokinetic study reporting colchicine disposition parameters. |
| popPK | Osmanlioglu_2026 | irrelevant | 0 | 0 | The study evaluates artemisinin derivatives as anthelmintics and only mentions colchicine as a reference binding site for molecular docking, providing no pharmacokinetic data for colchicine. |
| popPK | Ouyang_2005 | irrelevant | 0 | 0 | The paper describes the synthesis of tubulin inhibitors and mentions colchicine only as a binding reference, containing no pharmacokinetic data. |
| popPK | Ouyang_2006 | irrelevant | 0 | 0 | The study focuses on the synthesis and in vitro antimitotic activity of novel oxadiazole derivatives, using colchicine only as a comparator for binding site competition, and does not provide PK parameters for colchicine. |
| popPK | Pinto_2004 | irrelevant | 0 | 0 | The paper is an in-vitro bioassay for estrogen-like activity, not a pharmacokinetic study, and contains no PK parameters for colchicine. |
| popPK | Piwnica-Worms_1995 | irrelevant | 0 | 0 | The paper studies P-glycoprotein transport kinetics using Tc-SESTAMIBI in cell lines, with colchicine used only as a minor modulator/inhibitor, not as the subject of pharmacokinetic analysis. |
| popPK | Prinz_2009 | irrelevant | 0 | 0 | The paper describes the synthesis and in-vitro antiproliferative activity of novel anthracenone analogs, with colchicine serving only as a comparator ligand in binding assays, containing no pharmacokinetic data. |
| popPK | Quarmby_1996 | irrelevant | 0 | 0 | Colchicine is used only as a tool compound to block flagellar assembly in Chlamydomonas, with no pharmacokinetic parameters reported. |
| popPK | Rosenkranz_2008 | irrelevant | 0 | 0 | The paper is an in-vitro study on alkaloid-induced apoptosis in Trypanosomes and human leukemia cells, containing no pharmacokinetic parameters for colchicine. |
| popPK | Sato_2021 | irrelevant | 0 | 0 | The study focuses on echocardiographic outcomes in constrictive pericarditis and does not report any pharmacokinetic parameters for colchicine. |
| popPK | Sharma_2007 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on tubulin assembly and does not report pharmacokinetic parameters for colchicine. |
| popPK | Shinohara_1996 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of indocyanine green (ICG) in rabbits, using colchicine only as a mechanistic inhibitor to test liver function, rather than measuring colchicine's own pharmacokinetic parameters. |
| popPK | Snow_1980 | irrelevant | 0 | 0 | The paper studies the enzymatic properties of bovine milk fat globule membrane 5'-nucleotidase using colchicine as an experimental reagent, not a pharmacokinetic study of colchicine disposition. |
| popPK | Tahir_2003 | irrelevant | 0 | 0 | The paper studies the antitumor activity of A-289099, and colchiceine is only mentioned as a reference ligand in in vitro competition binding assays, with no pharmacokinetic data. |
| popPK | Takahashi_1995 | irrelevant | 0 | 0 | The study is a neurobehavioral experiment in rats where colchicine is used as a local neurotoxin to lesion the hippocampus, not as a subject drug for pharmacokinetic characterization. |
| popPK | Tanaka_2003 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of indocyanine green (ICG) to assess liver function, while colchicine is used only as an inhibitor of cytoskeletal structure to perturb the glucagon response, not as the subject drug for PK parameter extraction. |
| popPK | Tatematsu_1991 | irrelevant | 0 | 0 | The study focuses on the anti-HIV activity and therapeutic index (IC50/EC50) of colchicine derivatives in cell culture, not on pharmacokinetic parameters. |
| popPK | Thom_1979 | irrelevant | 0 | 0 | The study investigates lectin binding to cell surfaces and colchicine is used solely as a cytological manipulator, with no pharmacokinetic parameters reported. |
| popPK | Tiberghien_1996 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study ranking P-glycoprotein substrates/inhibitors and does not report pharmacokinetic parameters for colchiceine. |
| popPK | Ughetto_2026 | irrelevant | 0 | 0 | The study evaluates colchicine as an anti-inflammatory adjunct in a heart preservation model and reports no pharmacokinetic parameters (CL, V, ka) for colchicine. |
| popPK | Urata_1985 | irrelevant | 0 | 0 | The study is a mechanistic in vitro investigation of histamine release in rat basophilic leukemia cells, with colchiceine used only as a pharmacological agent to test microtubule function, and no pharmacokinetic parameters are reported. |
| popPK | Weiner_1998 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of colchicine's interaction with GABAA receptors, reporting no pharmacokinetic disposition parameters. |
| popPK | Weinling_1999 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of thiocolchicoside, not colchiceine, and colchiceine is only used as a reference for the assay. |
| popPK | Xie_2011 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro biological evaluation of a new tubulin inhibitor, using colchicine only as a reference binding probe, and contains no pharmacokinetic data. |
| popPK | Yamamoto_1987 | irrelevant | 0 | 0 | The paper is a mechanistic study on alpha-MSH secretion in rat pituitary cells where colchicine is used only as a tool to test microtubule involvement, and no pharmacokinetic parameters for colchicine are reported. |
| popPK | Zafar_2017 | irrelevant | 0 | 0 | The paper is a molecular docking and pharmacology study of thienopyridines using the colchicine binding site as a target, and it does not report any pharmacokinetic parameters for colchiceine. |
| popPK | Zaja_2008 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of P-glycoprotein-mediated resistance in fish cell lines using colchicine as a cross-resistance probe, not a pharmacokinetic study of colchiceine. |
| popPK | Zaja_2013 | irrelevant | 0 | 0 | Colchicine is used only as a substrate in in vitro assays to identify P-gp inhibitors, and no pharmacokinetic parameters for colchicine are reported. |
| popPK | Zefirov_2019 | irrelevant | 0 | 0 | The paper is about the synthesis and molecular docking of podophyllotoxin analogues, not the pharmacokinetics of colchiceine. |
| popPK | Zefirov_2021 | irrelevant | 0 | 0 | The paper is a medicinal chemistry and molecular docking study of a novel drug conjugate; colchiceine is only mentioned as a binding site reference, and no PK parameters are reported. |
| popPK | Zefirova_2017 | irrelevant | 0 | 0 | The paper describes the synthesis and in-vitro biological evaluation of novel antimitotic agents, containing no pharmacokinetic data or disposition parameters. |
| popPK | Zhang_2013 | irrelevant | 0 | 0 | The study investigates the anti-tumor activity and mechanism of a novel inhibitor CDBT, with colchiceine serving only as a comparative reference agent, and contains no pharmacokinetic parameters for colchiceine. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The study investigates the effect of ribociclib on P-gp-mediated multidrug resistance using colchicine as a probe substrate in cell culture, not the pharmacokinetics of colchiceine. |
| popPK | de-Carvalho_2022 | irrelevant | 0 | 0 | The study is an ecotoxicity assay in freshwater snails assessing embryotoxicity, not a pharmacokinetic study for colchicine. |
| popPK | van_2002 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of glycine receptors where colchicine is used as a tool compound, not a subject drug for pharmacokinetic analysis. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcolchiceine%5D&amp;body=Drug%3A%20colchiceine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_colchiceine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-11 22:58 UTC</sub>
