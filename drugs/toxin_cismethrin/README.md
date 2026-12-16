<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Cismethrin&quot;}]"></div>

# Cismethrin

- **generic name:** Cismethrin
- **T3DB:** [T3D1025](http://www.t3db.ca/toxins/T3D1025) · **PubChem:** [CID 37261](https://pubchem.ncbi.nlm.nih.gov/compound/37261)

## About

A pyrethroid is a synthetic chemical compound similar to the natural chemical pyrethrins produced by the flowers of pyrethrums (Chrysanthemum cinerariaefolium and C. coccineum). Pyrethroids are common in commercial products such as household insecticides and insect repellents. In the concentrations used in such products, they are generally harmless to human beings but can harm sensitive individuals. …

- **Category:** Pesticide, Household Toxin, Synthetic Toxin
- **Sources and uses:** Pyrethroids are used as insecticides.
- **Mechanism of toxicity:** Both type I and type II pyrethroids exert their effect by prolonging the open phase of the sodium channel gates when a nerve cell is excited. They appear to bind to the membrane lipid phase in the immediate vicinity of the sodium channel, thus modifying the channel kinetics. …
- **Health effects:** Pyrethroid effects typically include rapid onset of aggressive behavior and increased sensitivity to external stimuli, followed by fine tremor, prostration with coarse whole body tremor, elevated body temperature, coma, and death. Paresthesia, severe corneal damage, hypotension and tachycardia, associated with anaphylaxis, can also occur following pyrethriod poisoning.
- **Treatment:** Following oral exposure, the treatment is symptomatic and supportive and includes monitoring for the development of hypersensitivity reactions with respiratory distress. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D1025">T3DB T3D1025</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 35764-59-1</small></p>

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 06:27 | 14:33 | 0/0/0 | 0/0/0 | 0/0/0 | 220,443/9,285 | einfracz / qwen3.8-27b | 12 | 4/8 | 12/0 | 0 |

## Coverage

- **PubMed hits:** 50 matched, 82 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hedges_2019.pdf` | Hedges L et al., Metabolism of deltamethrin and cis- and…, Xenobiotica; the fate of fo… (2019) | popPK | 10 | [10.1080/00498254.2018.1474283](https://doi.org/10.1080/00498254.2018.1474283) | [29779438](https://pubmed.ncbi.nlm.nih.gov/29779438) | The paper reports quantitative kinetic parameters (Vmax, Km, CLint) for cismethrin (cis-permethrin) metabolism in human enzymes, but the specific numeric values are not present in the provided evidence text. |
| `Higgins_2020.pdf` | Higgins LG et al., Differential lymphatic versus portal ve…, Toxicology (2020) | popPK | 5 | [10.1016/j.tox.2020.152563](https://doi.org/10.1016/j.tox.2020.152563) | [32805335](https://pubmed.ncbi.nlm.nih.gov/32805335) | The study measures cis-permethrin (an isomer), not cismethrin, and the provided text lacks specific numeric kinetic parameters. |

<sub>queue written 2026-12-06 06:27 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abernathy_1978 | irrelevant | 0 | 0 | The paper studies cis-chlorprothixene, not cismethrin, and reports no kinetic parameters for cismethrin. |
| popPK | Abi_2021 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of anticoagulant rodenticides (bromadiolone and chlorophacinone) in voles, and does not contain any data for cismethrin. |
| popPK | Anadon_1988 | irrelevant | 0 | 0 | The study measures the kinetics of antipyrine, a probe substrate, to assess enzyme induction by permethrin, rather than measuring the toxicokinetic parameters of the subject substance cismethrin. |
| popPK | Anadón_1991 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for permethrin, not cismethrin. |
| popPK | Anadón_1995 | irrelevant | 0 | 0 | The study investigates the effects of flumethrin on antipyrine kinetics, and cismethrin is not mentioned or used as the subject substance. |
| popPK | Anadón_1996 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for deltamethrin, not cismethrin, which is the target substance. |
| popPK | Anadón_2006 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for lambda-cyhalothrin, not cismethrin. |
| popPK | Anand_2006 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for deltamethrin, not cismethrin. |
| popPK | Atherton_1999 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of neuromuscular blocking drugs (e.g., cisatracurium), not the pyrethroid insecticide cismethrin. |
| popPK | Atsriku_2015 | irrelevant | 0 | 0 | The paper studies the toxicokinetics of tanzisertib, a JNK inhibitor, and does not contain any data for cismethrin. |
| popPK | Chedik_2018 | irrelevant | 0 | 0 | The paper is a review of pesticide-transporter interactions and does not report specific quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for cismethrin. |
| popPK | Conejeros_2024 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Cotler_1992 | irrelevant | 0 | 0 | The paper studies the metabolism of acitretin and isoacitretin, not cismethrin. |
| popPK | Creech_1989 | irrelevant | 0 | 0 | The paper studies retinoic acid derivatives in mice and does not mention cismethrin. |
| popPK | Crow_2007 | irrelevant | 0 | 0 | The paper investigates the metabolism of several pyrethroids (permethrin, deltamethrin, etc.) but does not contain any data, parameters, or mentions of cismethrin. |
| popPK | Gammon_2015 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for bifenthrin, not cismethrin. |
| popPK | Gervas_2025 | irrelevant | 0 | 0 | The paper is a mathematical modeling study on malaria transmission dynamics and insecticide resistance in mosquitoes, containing no toxicokinetic parameters for cismethrin. |
| popPK | Godin_2007 | irrelevant | 0 | 0 | The paper focuses on the metabolism of deltamethrin and esfenvalerate, not cismethrin. |
| popPK | Hashimoto_2012 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for fucoxanthinol, a metabolite of fucoxanthin, but does not contain any data for cismethrin. |
| popPK | Head-Rapson_1994 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for mivacurium, not cismethrin. |
| popPK | Head-Rapson_1995 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of mivacurium isomers, not cismethrin. |
| popPK | Hedges_2019 | relevant | 10 | 2 | The paper reports quantitative kinetic parameters (Vmax, Km, CLint) for cismethrin (cis-permethrin) metabolism in human enzymes, but the specific numeric values are not present in the provided evidence text. |
| popPK | Hedges_2019_2 | irrelevant | 0 | 0 | Cismethrin is not mentioned in the provided evidence; the study focuses on deltamethrin and permethrin isomers. |
| popPK | Higgins_2020 | irrelevant | 5 | 0 | The study measures cis-permethrin (an isomer), not cismethrin, and the provided text lacks specific numeric kinetic parameters. |
| popPK | Hu_2026 | irrelevant | 0 | 0 | The paper studies the mechanism of liver injury in hepatocytes induced by lambda-cyhalothrin (a different pyrethroid), not cismethrin, and reports no toxicokinetic parameters. |
| popPK | Hughes_2016 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for bifenthrin, not cismethrin. |
| popPK | Hull_1995 | irrelevant | 0 | 0 | The paper discusses benzylisoquinolinium muscle relaxants (atracurium, mivacurium, etc.) and does not mention cismethrin. |
| popPK | Hultin_1986 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of N-(4-hydroxyphenyl)-all-trans-retinamide (4-HPR), not cismethrin. |
| popPK | Hunter_1995 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of 51W89 (an atracurium isomer), not cismethrin. |
| popPK | Jiang_2025 | irrelevant | 0 | 0 | The study investigates deltamethrin and cypermethrin, but does not report kinetic parameters for cismethrin, which is the target substance. |
| popPK | Jin_2025 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of Vitamin K1, not cismethrin. |
| popPK | Kamar_2026 | irrelevant | 0 | 0 | The paper is a narrative clinical review on chronic health effects of pyrethroid exposure that does not report any quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for cismethrin or any other specific pyrethroid. |
| popPK | Kastrissios_1996 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of CCNU (lomustine) and its metabolites, not cismethrin. |
| popPK | Khemawoot_2011 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of cis-mirincamycin, not cismethrin. |
| popPK | Kim_2007 | irrelevant | 0 | 0 | The study measures the toxicokinetics of deltamethrin, not the target substance cismethrin. |
| popPK | Kim_2010 | irrelevant | 0 | 0 | The paper reports kinetic parameters for deltamethrin, not cismethrin. |
| popPK | Kohno_1977 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for diltiazem, not cismethrin. |
| popPK | Li_1979 | irrelevant | 0 | 0 | The paper is an analytical method study for tricyclic neuroleptics (flupenthixol, etc.) and does not mention cismethrin or report any toxicokinetic parameters for it. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper studies the degradation of deltamethrin (a different substance) by a bacterium and contains no toxicokinetic parameters for cismethrin. |
| popPK | Lien_1994 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for mivacurium, a neuromuscular blocking agent, and does not contain data for cismethrin. |
| popPK | Löfberg_1990 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for etretin (all-trans and 13-cis isomers), not cismethrin. |
| popPK | Magnuson_2024 | irrelevant | 0 | 0 | The study investigates the neuroendocrine effects of bifenthrin in steelhead trout and does not report any toxicokinetic parameters for cismethrin. |
| popPK | Mallick_2020 | relevant | 10 | 2 | The paper develops a PBPK model for cis-permethrin (CPM) and reports kinetic parameters, but specific numeric values for CPM clearance and partition coefficients are primarily located in Supplementary material (Table 1S, Suppl 3) not included in the text, with only one specific value (Vmax for CPM in hepatocytes) found in the main text. |
| popPK | Markakis_1998 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for mivacurium, not cismethrin. |
| popPK | McNamara_1990 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for the retinoids etretinate and acitretin, not cismethrin. |
| popPK | Midha_1992 | irrelevant | 0 | 0 | The paper reports pharmacokinetics for doxepin, not cismethrin. |
| popPK | Price_2021 | irrelevant | 0 | 0 | The paper studies the kinetics of deltamethrin and permethrin, but does not contain any data for the target substance cismethrin. |
| popPK | Ray_1997 | irrelevant | 0 | 0 | The paper reports electrophysiological data (channel probability) for cismethrin in vitro, not quantitative toxicokinetic parameters like half-life, clearance, or partition coefficients. |
| popPK | Rheinfrank_2024 | irrelevant | 0 | 0 | The paper studies LUTETIUM-177 labeled RGD peptides for cancer theranostics and contains no kinetic parameters for the substance cismethrin. |
| popPK | Scollon_2009 | irrelevant | 0 | 0 | The paper studies cypermethrin and permethrin, but does not mention or report data for cismethrin. |
| popPK | Sethi_2019 | irrelevant | 1 | 0 | The paper reports plasma protein and lipoprotein binding profiles (percentages and comparisons) rather than quantitative toxicokinetic parameters such as clearance, half-life, or rate constants. |
| popPK | Sheets_1994 | irrelevant | 0 | 0 | The paper reports on deltamethrin, a different pyrethroid, and does not contain kinetic parameters for the subject substance cismethrin. |
| popPK | Shukla_1992 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for the antibiotic cefprozil (specifically its cis isomer), not for the pyrethroid cismethrin. |
| popPK | Shyu_1991 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for cefprozil (a cephalosporin antibiotic), not the pyrethroid insecticide cismethrin. |
| popPK | Shyu_1991_2 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for cefprozil (an antibiotic), not cismethrin. |
| popPK | Shyu_1992 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of cefprozil, not cismethrin. |
| popPK | Shyu_1992_2 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for cefprozil, not cismethrin. |
| popPK | Shyu_1992_3 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for cefprozil, not cismethrin. |
| popPK | Silver_1989 | irrelevant | 0 | 0 | The paper reports kinetic data for tetramethrin, not cismethrin. |
| popPK | Smith_1997 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for cisatracurium, not cismethrin. |
| popPK | Smith_1999 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for mivacurium chloride, not cismethrin. |
| popPK | Sparr_2001 | irrelevant | 0 | 0 | The paper discusses pharmacokinetics of neuromuscular blocking agents (rapacuronium, rocuronium, cisatracurium) and contains no data for cismethrin. |
| popPK | Sseguya_2026 | irrelevant | 0 | 0 | The paper models malaria transmission and pyrethroid resistance in mosquitoes, containing no toxicokinetic data for cismethrin. |
| popPK | Stott_1998 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of 1,3-dichloropropene, not cismethrin. |
| popPK | Sáez-Llorens_1990 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for cefprozil, not cismethrin. |
| popPK | Thépaut_2024 | irrelevant | 2 | 0 | The paper simulates exposure for a pyrethroid mixture where cismethrin is not the subject (permethrin, cypermethrin, and deltamethrin are the focus), and no specific quantitative kinetic parameters for cismethrin are provided in the text. |
| popPK | Tornero-Velez_2010 | irrelevant | 0 | 0 | The paper studies deltamethrin, not cismethrin; cismethrin is not mentioned as the subject substance. |
| popPK | Tsuji_1996 | irrelevant | 0 | 0 | The study focuses on the toxicokinetic interaction of empenthrin with pentobarbital, not on the pharmacokinetic parameters (half-life, clearance, etc.) of cismethrin itself. |
| popPK | Tsuji_1996_2 | irrelevant | 0 | 0 | The paper studies the mechanism of action of empenthrin (an inhibitor) on pentobarbital metabolism, not the toxicokinetic parameters of cismethrin. |
| popPK | Udayakumar_2024 | irrelevant | 0 | 0 | The paper studies quinalphos toxicity and does not report kinetic parameters for cismethrin. |
| popPK | Ueyama_2010 | relevant | 2 | 5 | The paper reports kinetic parameters (clearance) for pyrethroid metabolites (3PBAlc, 3PBAld) in rats, which are general markers often associated with cismethrin but not specific to the parent compound's disposition, and the specific pyrethroid precursor is not explicitly identified as cismethrin. |
| popPK | Usmani_2001 | irrelevant | 0 | 0 | The paper studies cypermethrin (a mixture of cis and trans isomers) in insects, and does not report quantitative kinetic parameters for the specific substance cismethrin as the sole subject. |
| popPK | Wester_1999 | irrelevant | 0 | 0 | The paper studies 4-[18F]fluoroproline in mice, not cismethrin. |
| popPK | Wise_1990 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of the antibiotic ceftibuten, not the pyrethroid cismethrin. |
| popPK | Wolansky_2008 | irrelevant | 0 | 0 | The paper is a review of neurobehavioral effects and dose-response data, containing no quantitative toxicokinetic parameters (half-life, clearance, etc.) for cismethrin or any other substance. |
| popPK | Zhao_2017 | irrelevant | 0 | 0 | The paper studies the enzyme CYP6B7 from Helicoverpa armigera and its interaction with bifenthrin, fenvalerate, and chlorpyrifos, but does not report kinetic parameters for cismethrin. |
| popPK | unknown_2023 | irrelevant | 0 | 0 | The paper reports on the risk assessment and pharmacokinetics of cyphenothrin, not cismethrin. |
| popPK | Østergaard_2003 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for mivacurium, not cismethrin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcismethrin%5D&amp;body=Drug%3A%20cismethrin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_cismethrin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
